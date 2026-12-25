/**
 * Los productos con visibilidad «Oculto» (cobros a medida) dejan de aparecer en listados públicos:
 * sitemap, API pública, buscador y feeds. Su enlace directo sigue abierto para poder pagar.
 */
function rgd_hidden_products() {
	static $ids = null;
	if ( null === $ids ) {
		global $wpdb;
		$ids = array_map( 'intval', $wpdb->get_col(
			"SELECT DISTINCT tr.object_id FROM {$wpdb->term_relationships} tr
			 JOIN {$wpdb->term_taxonomy} tt ON tt.term_taxonomy_id = tr.term_taxonomy_id
			 JOIN {$wpdb->terms} t ON t.term_id = tt.term_id
			 WHERE tt.taxonomy = 'product_visibility' AND t.slug = 'exclude-from-catalog'"
		) );
	}
	return $ids;
}

function rgd_is_hidden_product( $id ) {
	$id = (int) $id;
	return $id && ( in_array( $id, rgd_hidden_products(), true ) || in_array( (int) wp_get_post_parent_id( $id ), rgd_hidden_products(), true ) );
}

function rgd_product_route( $request ) {
	return ! current_user_can( 'edit_products' )
		&& preg_match( '#^/(wc/store(/v\d+)?/products|wp/v2/(product|search))(/|$)#', $request->get_route() );
}

// API pública: fuera de los listados y de sus totales.
add_filter( 'rest_request_before_callbacks', function ( $response, $handler, $request ) {
	if ( ! is_wp_error( $response ) && 'GET' === $request->get_method() && rgd_product_route( $request ) ) {
		$request->set_param( 'exclude', array_merge( wp_parse_id_list( $request['exclude'] ?? array() ), rgd_hidden_products() ) );
	}
	return $response;
}, 10, 3 );

// API pública: ni pidiéndolos por su número.
add_filter( 'rest_request_after_callbacks', function ( $response, $handler, $request ) {
	if ( ! $response instanceof WP_REST_Response || ! rgd_product_route( $request ) ) {
		return $response;
	}
	$data = $response->get_data();
	if ( ! is_array( $data ) ) {
		return $response;
	}
	if ( isset( $data['id'] ) ) {
		return rgd_is_hidden_product( $data['id'] )
			? new WP_Error( 'rest_post_invalid_id', 'Not found.', array( 'status' => 404 ) )
			: $response;
	}
	if ( wp_is_numeric_array( $data ) ) {
		$response->set_data( array_values( array_filter( $data, function ( $item ) {
			$item = (array) $item;
			return ! rgd_is_hidden_product( $item['product_id'] ?? $item['id'] ?? 0 );
		} ) ) );
	}
	return $response;
}, 10, 3 );

// Sitemap de WordPress.
add_filter( 'wp_sitemaps_posts_query_args', function ( $args, $post_type ) {
	if ( 'product' === $post_type ) {
		$args['post__not_in'] = array_merge( $args['post__not_in'] ?? array(), rgd_hidden_products() );
	}
	return $args;
}, 10, 2 );

// Buscador y feeds.
add_action( 'pre_get_posts', function ( $query ) {
	if ( ! is_admin() && $query->is_main_query() && ( $query->is_search() || $query->is_feed() ) ) {
		$query->set( 'post__not_in', array_merge( (array) $query->get( 'post__not_in' ), rgd_hidden_products() ) );
	}
} );

// Que los buscadores no indexen la ficha del cobro.
add_filter( 'wp_robots', function ( $robots ) {
	return is_singular( 'product' ) && rgd_is_hidden_product( get_queried_object_id() )
		? array( 'noindex' => true, 'nofollow' => true )
		: $robots;
}, 99 );

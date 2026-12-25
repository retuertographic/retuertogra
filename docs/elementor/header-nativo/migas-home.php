// Migas de WooCommerce: «Home» va a la web principal, en el idioma de la página.
add_filter( 'woocommerce_breadcrumb_home_url', function () {
	$lang = apply_filters( 'wpml_current_language', null );
	return 'es' === $lang ? 'https://retuertographicdesign.com/es/' : 'https://retuertographicdesign.com/';
} );

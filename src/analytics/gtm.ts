// Google Tag Manager, gated by the cookie notice (src/consent/store.ts).
//
// - Consent Mode v2 defaults are "denied" for everything except security.
// - GTM is only loaded once the visitor accepts "statistics" or "marketing"
//   (it is never requested before that, so no Google cookies or pings).
// - Choices made later (banner or "Manage consent") update Consent Mode and,
//   if needed, load GTM on the spot.
// - Contact and purchase actions are pushed to the dataLayer as events
//   (whatsapp_click, whatsapp_form_submit, quote_open, booking_open,
//   shop_click, phone_click, email_click) so GTM triggers can turn them into
//   GA4 events or conversions.

/** Container ID; NEXT_PUBLIC_GTM_ID overrides it at build time. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-MTMBWTLR";

const script = (id: string) => `(function(w,d){
w.dataLayer=w.dataLayer||[];function g(){w.dataLayer.push(arguments)}w.gtag=w.gtag||g;
var D="denied",G="granted",loaded=false;
g("consent","default",{ad_storage:D,ad_user_data:D,ad_personalization:D,analytics_storage:D,functionality_storage:D,personalization_storage:D,security_storage:G,wait_for_update:500});
g("set","ads_data_redaction",true);
function c(n){return d.cookie.indexOf("cmplz_"+n+"=allow")>-1}
function apply(){
var s=c("statistics"),m=c("marketing"),p=c("preferences");
g("consent","update",{analytics_storage:s?G:D,ad_storage:m?G:D,ad_user_data:m?G:D,ad_personalization:m?G:D,functionality_storage:p?G:D,personalization_storage:p?G:D});
if((s||m)&&!loaded){loaded=true;w.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});
var j=d.createElement("script");j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id=${id}";d.head.appendChild(j)}
}
if(d.cookie.indexOf("cmplz_banner-status=dismissed")>-1)apply();
w.addEventListener("cmplz_status_change",apply);
d.addEventListener("click",function(e){
var a=e.target&&e.target.closest&&e.target.closest("a,button");if(!a)return;
var h=a.getAttribute("href")||"",ev=null;
if(/wa\\.me|whatsapp\\.com/.test(h))ev="whatsapp_click";
else if(a.hasAttribute("data-booking"))ev="booking_open";
else if(a.hasAttribute("data-quote")||/#form$/.test(h))ev="quote_open";
else if(/\\/\\/shop\\.|\\/product\\/|\\/cart\\/|\\/checkout\\//.test(h))ev="shop_click";
else if(h.indexOf("tel:")===0)ev="phone_click";
else if(h.indexOf("mailto:")===0)ev="email_click";
if(ev)w.dataLayer.push({event:ev,link_url:h||null,link_text:(a.textContent||"").trim().slice(0,80)});
},true);
})(window,document);`;

/** Inline <head> script, placed after CONSENT_HEAD_SCRIPT. */
export const GTM_HEAD_SCRIPT = script(GTM_ID);

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/** Pushes an event to the dataLayer (it is only sent to Google if GTM loaded with consent). */
export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  const w = window as DataLayerWindow;
  (w.dataLayer ??= []).push({ event, ...params });
}

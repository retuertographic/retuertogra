import { BUSINESS } from "@/config/site";

// Google Analytics 4 and Google Tag Manager, gated by the cookie notice
// (src/consent/store.ts).
//
// - Consent Mode v2 defaults are "denied" for everything except security.
// - GA4 (gtag.js) loads only once the visitor accepts "statistics"; GTM once
//   they accept "statistics" or "marketing". Nothing is requested before that,
//   so there are no Google cookies or pings without consent.
// - Choices made later (banner or "Manage consent") update Consent Mode and,
//   if needed, load the scripts on the spot.
// - Contact and purchase actions are sent as GA4 events and pushed to the
//   dataLayer for GTM triggers: whatsapp_click, whatsapp_form_submit,
//   quote_open, booking_open, shop_click, phone_click, email_click.
// - "Summarise or ask with AI" in articles (blog/ask-ai.tsx) sends
//   ai_click_chatgpt and ai_click_claude.
// - link_url never carries the query string: WhatsApp links hold the visitor's
//   message there (name, phone, email). The "open WhatsApp again" button
//   (data-wa-reopen) and the article share links are not counted as messages.
// - The Google Ads tag (AW-…) is configured on the same gtag.js, only with
//   "marketing" consent.
// - The OpenAI Ads pixel (oaiq) loads only with "marketing" consent; it
//   gets "page_viewed" on every page (including client-side navigation) and
//   the custom conversion "presupuesto" when a WhatsApp form is sent
//   (whatsapp_form_submit, fired on the thank-you page).
//   Withdrawing marketing consent calls oaiq("consent", false).
// - GA4 is configured here, so do NOT add another GA4 "Google tag" with the
//   same ID inside GTM (it would count every visit twice).

/** Tag Manager container; NEXT_PUBLIC_GTM_ID overrides it at build time. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-MTMBWTLR";
/** GA4 measurement ID; NEXT_PUBLIC_GA_ID overrides it at build time. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-STTV1FNKY7";
/** Google Ads tag; NEXT_PUBLIC_AW_ID overrides it at build time. */
export const AW_ID = process.env.NEXT_PUBLIC_AW_ID || "AW-18637662281";
/** OpenAI Ads pixel; NEXT_PUBLIC_OAI_PIXEL_ID overrides it at build time. */
export const OAI_PIXEL_ID = process.env.NEXT_PUBLIC_OAI_PIXEL_ID || "61NcC5uCJSUrUdciKdFtH4";

const script = (id: string, ga: string, oai: string, aw: string) => `(function(w,d){
w.dataLayer=w.dataLayer||[];function g(){w.dataLayer.push(arguments)}w.gtag=w.gtag||g;
var D="denied",G="granted",loaded=false,gaLoaded=false,awLoaded=false,gtagJs=false,oaiOn=null;
function load(src){var j=d.createElement("script");j.async=true;j.src=src;d.head.appendChild(j)}
g("consent","default",{ad_storage:D,ad_user_data:D,ad_personalization:D,analytics_storage:D,functionality_storage:D,personalization_storage:D,security_storage:G,wait_for_update:500});
g("set","ads_data_redaction",true);
function c(n){return d.cookie.indexOf("cmplz_"+n+"=allow")>-1}
function apply(){
var s=c("statistics"),m=c("marketing"),p=c("preferences");
g("consent","update",{analytics_storage:s?G:D,ad_storage:m?G:D,ad_user_data:m?G:D,ad_personalization:m?G:D,functionality_storage:p?G:D,personalization_storage:p?G:D});
function gtagLoad(tid){if(!gtagJs){gtagJs=true;g("js",new Date());load("https://www.googletagmanager.com/gtag/js?id="+tid)}}
if(s&&!gaLoaded){gaLoaded=true;gtagLoad("${ga}");g("config","${ga}")}
if(m&&!awLoaded){awLoaded=true;gtagLoad("${aw}");g("config","${aw}")}
if(m&&oaiOn===null){var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=w.oaiq||q;w.oaiq("init",{pixelId:"${oai}",debug:false});load("https://bzrcdn.openai.com/sdk/oaiq.min.js");
var pv=function(){if(oaiOn)w.oaiq("measure","page_viewed",{type:"contents"})},ps=history.pushState;history.pushState=function(){var r=ps.apply(this,arguments);setTimeout(pv,0);return r};w.addEventListener("popstate",pv);setTimeout(pv,0)}
if(w.oaiq&&oaiOn!==m){oaiOn=m;w.oaiq("consent",m)}
if((s||m)&&!loaded){loaded=true;w.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});load("https://www.googletagmanager.com/gtm.js?id=${id}")}
}
w.rgdTrack=function(ev,p){p=p||{};w.dataLayer.push(Object.assign({event:ev},p));g("event",ev,p);if(ev==="whatsapp_form_submit"&&oaiOn)w.oaiq("measure","custom",{type:"custom"},{custom_event_name:"presupuesto"})};
if(d.cookie.indexOf("cmplz_banner-status=dismissed")>-1)apply();
w.addEventListener("cmplz_status_change",apply);
d.addEventListener("click",function(e){
var a=e.target&&e.target.closest&&e.target.closest("a,button");if(!a)return;
var h=a.getAttribute("href")||"",ev=null;
if(a.hasAttribute("data-wa-reopen"))return;
if(h.indexOf("https://wa.me/${BUSINESS.whatsapp}")===0)ev="whatsapp_click";
else if(a.hasAttribute("data-booking"))ev="booking_open";
else if(a.hasAttribute("data-quote")||/#form$/.test(h))ev="quote_open";
else if(/\\/\\/shop\\.|\\/product\\/|\\/cart\\/|\\/checkout\\//.test(h))ev="shop_click";
else if(h.indexOf("tel:")===0)ev="phone_click";
else if(h.indexOf("mailto:")===0&&h.indexOf("mailto:?")!==0)ev="email_click";
if(ev)w.rgdTrack(ev,{link_url:h.split("?")[0]||undefined,link_text:(a.textContent||"").trim().slice(0,80)});
},true);
})(window,document);`;

/** Inline <head> script, placed after CONSENT_HEAD_SCRIPT. */
export const GTM_HEAD_SCRIPT = script(GTM_ID, GA_ID, OAI_PIXEL_ID, AW_ID);

type TrackWindow = Window & { rgdTrack?: (event: string, params?: Record<string, unknown>) => void };

/** Sends a GA4 event and a dataLayer event (only reaches Google with consent). */
export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  (window as TrackWindow).rgdTrack?.(event, params);
}

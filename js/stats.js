// The website's visit statistics, sent to Daydim's PostHog project on its European servers.
// Nothing is stored on the visitor's device (persistence "memory": no cookies, no local or session
// storage), so each page view stands alone and the site needs no cookie banner. PostHog works out the
// visitor's country from the IP address and does not keep the address. Recorded: page views (with
// the referring site and any campaign tag), how far down the page a visitor scrolled (sent as they
// leave), and clicks on the buttons marked data-track (the store buttons). No session recording, no
// surveys, no automatic click capture. Visits from anywhere but daydim.app (a copy opened on the PC)
// are marked test, which the PostHog project's test filter leaves out, as it does the app's test runs.

// PostHog's loader, as its documentation gives it (posthog.com/docs/libraries/js): it queues calls
// until the library itself has loaded.
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

posthog.init("phc_DjSEi98xyYKHERFzCZyXHqdzjh6ZrK78K3wkQ3ibj7n5", {
	api_host: "https://eu.i.posthog.com",
	defaults: "2026-08-30",
	persistence: "memory",
	autocapture: false,
	capture_pageview: true,
	capture_pageleave: true,
	disable_session_recording: true,
	disable_surveys: true,
});
// Every event says it came from the website, so the app's charts and the site's stay apart.
posthog.register(location.hostname === "daydim.app" ? { site: "website" } : { site: "website", test: true });

// A click on a marked button: data-track names the event, data-place says which button (top, hero,
// closing) and data-store which store, "coming_soon" until the buttons link to the stores.
document.addEventListener("click", function (event) {
	var button = event.target.closest && event.target.closest("[data-track]");
	if (button) {
		posthog.capture(button.getAttribute("data-track"), {
			place: button.getAttribute("data-place"),
			store: button.getAttribute("data-store") || "coming_soon",
		});
	}
});

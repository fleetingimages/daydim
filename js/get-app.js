// The "Get the app" pill at the top goes to the visitor's own store: iPhones and iPads to the App
// Store, Android phones and tablets to Google Play. Everywhere else (computers) it keeps its own link,
// down to the closing section, where both stores' badges are. Its click is counted by stats.js, with
// data-store saying where it went.
(function () {
	var pill = document.querySelector(".get-app");
	if (!pill) return;
	var agent = navigator.userAgent;
	// An iPad's Safari says it is a Mac; only the touch screen tells them apart.
	var apple = /iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
	var store = apple ? "app_store" : /Android/.test(agent) ? "google_play" : null;
	if (store) {
		pill.href = document.querySelector('.badges [data-store="' + store + '"]').href;
		pill.setAttribute("data-store", store);
	}
})();

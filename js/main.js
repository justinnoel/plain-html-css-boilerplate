(() => {
	const menuBtn = document.getElementById("menu-btn");
	const siteNavigation = document.getElementById("site-navigation");

	if (!menuBtn || !siteNavigation) {
		return;
	}

	menuBtn.addEventListener("click", () => {
		siteNavigation.classList.toggle("site-navigation--expanded");
	});
})();

(() => {
	const menuBtn = document.getElementById("menu-btn");
	const siteNavigation = document.getElementById("site-navigation");

	if (!menuBtn || !siteNavigation) {
		return;
	}

	function toggleNavigation() {
		menuBtn.ariaExpanded = menuBtn.ariaExpanded === "false";

		menuBtn.ariaLabel =
			menuBtn.ariaExpanded === "true" ? "Close Menu" : "Open Menu";

		siteNavigation.classList.toggle("site-navigation--expanded");
		menuBtn.focus();
	}

	menuBtn.addEventListener("click", () => {
		toggleNavigation();
	});

	siteNavigation.addEventListener("click", (event) => {
		const target = event.target;
		if (target.href) {
			toggleNavigation();
		}
	});

	document.addEventListener("keydown", (event) => {
		const key = event.key;

		switch (key) {
			case "Esc":
			case "Escape":
				toggleNavigation();
				break;
		}
	});
})();

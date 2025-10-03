(() => {
	// Manages the menu button and navigation.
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

	// Manage the carousel
	(() => {
		const SELECTORS = {
			CAROUSEL: ".carousel",
			CAROUSEL_ITEMS: ".carousel__items",
		};

		const DIRECTIONS = {
			FORWARD: "forward",
			BACKWARD: "backward",
		};

		function scrollCarousel({ carouselEl, direction }) {
			const carouselItemsEl = carouselEl.querySelector(
				SELECTORS.CAROUSEL_ITEMS,
			);

			if (!carouselItemsEl || carouselItemsEl.childElementCount === 0) {
				return;
			}

			const scrollMultiplier = direction === DIRECTIONS.FORWARD ? 1 : -1;
			const itemWidth =
				carouselItemsEl.scrollWidth / carouselItemsEl.childElementCount;
			const scrollAmount = scrollMultiplier * itemWidth;
			const newScrollPosition = carouselItemsEl.scrollLeft + scrollAmount;

			const maxScroll =
				carouselItemsEl.scrollWidth - carouselItemsEl.clientWidth;
			const boundedPosition = Math.max(
				0,
				Math.min(newScrollPosition, maxScroll),
			);

			carouselItemsEl.scrollTo({
				left: boundedPosition,
				behavior: "smooth",
			});
		}

		function handleCarouselClick(event) {
			const target = event.target;
			const direction = target.dataset.carouselDirection;

			if (!direction) {
				return;
			}

			const carousel = target.closest(SELECTORS.CAROUSEL);
			if (carousel) {
				scrollCarousel({ carouselEl: carousel, direction });
			}
		}

		function initCarousels() {
			const carousels = document.querySelectorAll(SELECTORS.CAROUSEL);
			carousels.forEach((carousel) => {
				carousel.addEventListener("click", handleCarouselClick);
			});
		}

		if (document.readyState === "loading") {
			document.addEventListener("DOMContentLoaded", initCarousels);
		} else {
			initCarousels();
		}
	})();
})();

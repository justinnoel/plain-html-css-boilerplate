/* 
	Manage the menu button and navigation.
*/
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

/* 
	Manage the carousel
	NOTE: scrollend is not available reliably
*/

(async () => {
	const SELECTORS = {
		CAROUSEL: ".carousel",
		CAROUSEL_ITEMS: ".carousel__items",
	};

	const DIRECTIONS = {
		FORWARD: "forward",
		BACKWARD: "backward",
	};

	function manageButtons({ carouselEl }) {
		const carouselItemsEl = carouselEl.querySelector(SELECTORS.CAROUSEL_ITEMS);

		if (!carouselItemsEl || carouselItemsEl.childElementCount === 0) {
			return;
		}
		const backwardBtn = carouselEl.querySelector(
			`[data-carousel-direction="${DIRECTIONS.BACKWARD}"]`,
		);
		const forwardBtn = carouselEl.querySelector(
			`[data-carousel-direction="${DIRECTIONS.FORWARD}"]`,
		);

		backwardBtn.disabled = carouselItemsEl.scrollLeft === 0 ? true : null;
		forwardBtn.disabled =
			carouselItemsEl.scrollLeft === carouselItemsEl.scrollLeftMax
				? true
				: null;
	}

	async function waitForScrollEnd(element) {
		return new Promise((resolve) => {
			let lastScrollLeft = element.scrollLeft;

			let samePositionCount = 0;

			function checkScrollPosition() {
				const currentScrollLeft = element.scrollLeft;

				if (currentScrollLeft === lastScrollLeft) {
					samePositionCount++;
					// If position hasn't changed for 10 frames, consider it done
					// A fairly long time is needed due to smooth scrolling.
					if (samePositionCount >= 10) {
						resolve();
						return;
					}
				} else {
					samePositionCount = 0;
				}

				lastScrollLeft = currentScrollLeft;
				requestAnimationFrame(checkScrollPosition);
			}

			requestAnimationFrame(checkScrollPosition);
		});
	}

	async function scrollCarousel({ carouselEl, direction }) {
		const carouselItemsEl = carouselEl.querySelector(SELECTORS.CAROUSEL_ITEMS);

		if (!carouselItemsEl || carouselItemsEl.childElementCount === 0) {
			return;
		}

		const scrollMultiplier = direction === DIRECTIONS.FORWARD ? 1 : -1;
		const itemWidth =
			carouselItemsEl.scrollWidth / carouselItemsEl.childElementCount;
		const scrollAmount = scrollMultiplier * itemWidth;
		const newScrollPosition = carouselItemsEl.scrollLeft + scrollAmount;

		const maxScroll = carouselItemsEl.scrollWidth - carouselItemsEl.clientWidth;
		const boundedPosition = Math.max(0, Math.min(newScrollPosition, maxScroll));

		carouselItemsEl.scrollTo({
			left: boundedPosition,
			behavior: "smooth",
		});

		await waitForScrollEnd(carouselItemsEl);
	}

	async function handleCarouselClick(event) {
		const target = event.target;
		const direction = target.dataset.carouselDirection;

		if (!direction) {
			return;
		}

		const carousel = target.closest(SELECTORS.CAROUSEL);
		if (carousel) {
			await scrollCarousel({ carouselEl: carousel, direction });
			manageButtons({ carouselEl: carousel });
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

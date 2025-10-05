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

	function manageButtons({ carousel }) {
		const carouselItems = carousel.querySelector(SELECTORS.CAROUSEL_ITEMS);
		const maxScroll = carouselItems.scrollWidth - carouselItems.clientWidth;

		if (!carouselItems || carouselItems.childElementCount === 0) {
			return;
		}
		const backwardBtn = carousel.querySelector(
			`[data-carousel-direction="${DIRECTIONS.BACKWARD}"]`,
		);
		const forwardBtn = carousel.querySelector(
			`[data-carousel-direction="${DIRECTIONS.FORWARD}"]`,
		);

		backwardBtn.disabled = carouselItems.scrollLeft === 0 ? true : null;
		forwardBtn.disabled = carouselItems.scrollLeft === maxScroll ? true : null;
	}

	/*	Scrollend is not reliable on all browsers. 
			Instead, wait for a determination that scrolling
			is no longer incrementing.
	*/
	async function waitForScrollEnd(element) {
		return new Promise((resolve) => {
			let lastScrollLeft = element.scrollLeft;

			let samePositionCount = 0;

			function checkScrollPosition() {
				const currentScrollLeft = element.scrollLeft;

				if (currentScrollLeft === lastScrollLeft) {
					samePositionCount++;
					// If position hasn't changed for 3 frames, consider it done
					// A fairly long time is needed due to smooth scrolling.
					if (samePositionCount >= 3) {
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

	function scrollCarousel({ carousel, direction }) {
		const carouselItems = carousel.querySelector(SELECTORS.CAROUSEL_ITEMS);

		if (!carouselItems || carouselItems.childElementCount === 0) {
			return;
		}

		const scrollMultiplier = direction === DIRECTIONS.FORWARD ? 1 : -1;
		const itemWidth =
			carouselItems.scrollWidth / carouselItems.childElementCount;
		const scrollAmount = scrollMultiplier * itemWidth;
		const newScrollPosition = carouselItems.scrollLeft + scrollAmount;

		const maxScroll = carouselItems.scrollWidth - carouselItems.clientWidth;
		const boundedPosition = Math.max(0, Math.min(newScrollPosition, maxScroll));

		carouselItems.scrollTo({
			left: boundedPosition,
			behavior: "smooth",
		});
	}

	async function handleCarouselClick(event) {
		const target = event.target;
		const carousel = target.closest(SELECTORS.CAROUSEL);

		if (carousel) {
			const direction = target.dataset.carouselDirection;

			if (!direction) {
				return;
			}

			scrollCarousel({ carousel: carousel, direction });
		}
	}

	async function handleCarouselScroll(event) {
		const target = event.target;

		await waitForScrollEnd(target);

		const carousel = target.parentElement;

		manageButtons({ carousel });
	}

	function initCarousels() {
		const carousels = document.querySelectorAll(SELECTORS.CAROUSEL);

		carousels.forEach((carousel) => {
			const carouselItems = carousel.querySelector(SELECTORS.CAROUSEL_ITEMS);

			carousel.addEventListener("click", handleCarouselClick);
			carouselItems.addEventListener("scroll", handleCarouselScroll);
		});
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initCarousels);
	} else {
		initCarousels();
	}
})();

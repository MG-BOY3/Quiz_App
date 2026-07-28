

function ChangingPage(from, to) {
	from.classList.add("prevPageSlideOutAnimation");

	from.addEventListener("transitionend", function() {
		from.classList.add('prevPageHidden');
		to.classList.add('NextPageDisplaying');

		requestAnimationFrame(() => {
       	 to.classList.add("NextPageSlideInAnimation");
    	});
	}, { once: true});
}


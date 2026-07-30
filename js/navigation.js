

function nextChangingPage(from, to) {
	if (to.classList.contains('prevPageSlideOutAnimation') && to.classList.contains('prevPageHidden')) {
		to.classList.remove('prevPageSlideOutAnimation');
		to.classList.remove('prevPageHidden');
	}

	if (from.classList.contains('nextPageDisplaying') && from.classList.contains('nextPageSlideInAnimation')) {
		from.classList.remove('nextPageDisplaying');
		from.classList.remove('nextPageSlideInAnimation');
	}

	from.classList.add("prevPageSlideOutAnimation");

	from.addEventListener("transitionend", function() {
		from.classList.add('prevPageHidden');
		to.classList.add('nextPageDisplaying');

		requestAnimationFrame(() => {
       	 to.classList.add("nextPageSlideInAnimation");
    	});
	}, { once: true});
}


// function prevChangingPage(from, to) {
// 	from.classList.add("prevPageSlideOutAnimation");

// 	from.addEventListener("transitionend", function() {
// 		from.classList.add('prevPageHidden');
// 		to.classList.add('nextPageDisplaying');

// 		requestAnimationFrame(() => {
//        	 to.classList.add("nextPageSlideInAnimation");
//     	});
// 	}, { once: true});
// }



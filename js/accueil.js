
const categories = document.querySelectorAll(".category");

const startBtn = document.querySelector(".startBtn");
const currentPageTitle = document.querySelector(".currentPageTitle");
const jauge = document.querySelector(".jauge");


// _________FUNCTIONS___________//


function addingLogo(category) {
	
		category.innerHTML += ` 
		<div class="AddingYesLogo">
			<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check-big-icon lucide-circle-check-big">
				<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>
			</svg>
		</div>
	`;

	const newStyles = document.createElement('style');

	newStyles.textContent = ` 
		.AddingYesLogo{
			position: absolute;
			right: 10px;
			top: 10px;
		}
	`;

	document.head.appendChild(newStyles);
}

function selectedCategory(categoryFocused) {
	categories.forEach(category =>{
		const logo = category.querySelector(".AddingYesLogo");
		logo.remove();
	});
	addingLogo(categoryFocused);
}




// _______EVENTS________//

categories.forEach(category =>{
	category.addEventListener("focus", function () {
		if (category.focus){
			addingLogo(category);
		}else{
			console.log('Failed!');
		}
	})
})

startBtn.addEventListener("click", function() {
	nextChangingPage(accueil_page, main_page);
	currentPageTitle.textContent = "Quiz Game";

	jauge.classList.add("jaugeAnimation");
	// fillingQuestionAndAnswers();
	
	// setInterval(function gettingDownSecond() {
	// 	currentSeconde.textContent = currentSeconde.textContent -1;
	// 	console.log(currentSeconde);
	// 	questionContainer.classList.add('animatingTime')
	// }, 1000);
});









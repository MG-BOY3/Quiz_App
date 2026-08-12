
const currentPageTitle = document.querySelector(".currentPageTitle");

const categories = document.querySelectorAll(".category");
let currentTopic = "";
const startBtn = document.querySelector(".startBtn");

// _________FUNCTIONS___________//


function addingLogo(category) {

	category.insertAdjacentHTML('beforeend', ` 
		<div class="AddingYesLogo">
			<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-icon lucide-check">
			<path d="M20 6 9 17l-5-5"/>
			</svg>
		</div>
	`);
}


function selectedCategory(categoryFocused) {
	if (categoryFocused.querySelector(".AddingYesLogo")) {
		return;
	}
	categories.forEach(category =>{
		if (category.querySelector(".AddingYesLogo")) {
			const logo = category.querySelector(".AddingYesLogo");
			logo.remove();
		}
	})
	addingLogo(categoryFocused);
}




// _______EVENTS________//

categories.forEach(category =>{
	category.addEventListener("focus", function () {
		if (category.focus){
			selectedCategory(category);
			currentTopic = category.querySelector('.topic').textContent.toLowerCase().trim();
			console.log(currentTopic);
		}
	})
})



startBtn.addEventListener("click", function() {
	nextChangingPage(accueil_page, main_page);
	currentPageTitle.textContent = "Quiz Game";

	jauge.classList.add("jaugeAnimation");

	requestAnimationFrame(animate);
	categoryChosenLogo(currentTopic);
	fillingQuestionAndAnswers(currentTopic);
});









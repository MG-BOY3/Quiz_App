
const currentPageTitle = document.querySelector(".currentPageTitle");

const categoriesContainer = document.querySelector(".categoriesContainer");
const categories = document.querySelectorAll(".category");
let currentTopic = "";

const startBtn = document.querySelector(".startBtn");
let categorySelected = false;

// _________FUNCTIONS___________//

function addingSelectedLogo(category) {

	category.insertAdjacentHTML('beforeend', ` 
		<div class="AddingYesLogo">
			<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-icon lucide-check">
				<path d="M20 6 9 17l-5-5"/>
			</svg>
		</div>
	`);
}

function removeSelectedLogo() {
	categories.forEach(category =>{
		if (category.querySelector(".AddingYesLogo")) {
			const logo = category.querySelector(".AddingYesLogo");
			logo.remove();
		}
	})
	categorySelected = false;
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
	addingSelectedLogo(categoryFocused);
}




// _______EVENTS________//

document.addEventListener('click', (e) => {
	if (!e.target.closest('.category')){
		removeSelectedLogo();
		return;
	}
})

categoriesContainer.addEventListener('click', (e) => {
	if (e.target.closest('.category')) {
		const category = e.target.closest('.category');
		selectedCategory(category);
		categorySelected = true;
		currentTopic = category.querySelector('.topic').textContent.toLowerCase().trim();
		return;
	}
	removeSelectedLogo();
});


accueil_page.classList.add('active');
startBtn.addEventListener("click", function() {
	if (categorySelected) {
		navigateToNextPage('quiz');
		console.log(currentPage);
		currentPageTitle.textContent = "Quiz Game";

		jauge.classList.add("jaugeAnimation");

		startTimer();
		categoryChosenLogo(currentTopic);
		fillingQuestionAndAnswers(currentTopic);	
	}
});










const startBtn = document.querySelector(".startBtn");
const currentPageTitle = document.querySelector(".currentPageTitle");
const jauge = document.querySelector(".jauge");

startBtn.addEventListener("click", function() {
	ChangingPage(accueil_page, main_page);
	currentPageTitle.textContent = "Quiz Game";

	jauge.classList.add("jaugeAnimation");
});


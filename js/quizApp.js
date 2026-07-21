
const accueil_page = document.getElementById("accueil_page");
const startBtn = document.querySelector(".startBtn");
let currentSeconde = document.querySelector(".currentSeconde");

//______About_The_Progress_Bar________//
const timeContainer = document.querySelector(".timeContainer");
let percent = 35;

timeContainer.style.background =
`conic-gradient(var(--violetColorUsed), turquoise ${percent*3.6}deg,#E6E6E6 0deg)`;


// setInterval(function gettingDownSecond() {
// 	currentSeconde.textContent = currentSeconde.textContent -1;
// 	console.log(currentSeconde);
// 	// if (currentSeconde.textContent === "0") {
// 	// 	currentSeconde.textContent = "0";
// 	// }
// }, 1000);

// console.log(startBtn);


startBtn.addEventListener("click", function() {
	console.log("Clicked!!!");
	accueil_page.classList.add("nextPageAnimation");

	accueil_page.addEventListener("transitionend", function() {
		console.log("Transitionend!!!");
		accueil_page.classList.add('prevPageDisappeared');
	}, { once: true});
});





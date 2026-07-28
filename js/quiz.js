

//______About_The_Progress_Bar________//
const timeContainer = document.querySelector(".timeContainer");
let currentSeconde = document.querySelector(".currentSeconde");
let percent = 35;

timeContainer.style.background =
`conic-gradient(var(--violetColorUsed) ${percent*3.6}deg,#E6E6E6 0deg)`;

// setInterval(function gettingDownSecond() {
// 	currentSeconde.textContent = currentSeconde.textContent -1;
// 	console.log(currentSeconde);
// 	// if (currentSeconde.textContent === "0") {
// 	// 	currentSeconde.textContent = "0";
// 	// }
// }, 1000);
// 




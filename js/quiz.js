
const questionContainer = document.querySelector(".questionContainer");
const answersContainer = document.querySelectorAll(".answerContainer");
const quitBtn = document.querySelector('.quitBtn');
const nextBtn = document.querySelector('.nextBtn');

//______About_The_Progress_Bar________//
const timeContainer = document.querySelector(".timeContainer");
let currentSeconde = document.querySelector(".currentSeconde");
let percent = 35;

// _________FUNCTIONS___________//

function fillingQuestionAndAnswers() {
	dataAboutThisDomain = scienceQuestions();
	questionContainer.textContent = `${dataAboutThisDomain.theFirst.question}`;

	for (let i = 0; i < suggestions.length; i++) {
		suggestions[i].textContent = `${dataAboutThisDomain.theFirst.answers[i]}`;
	}
}


// _________EVENTS__________//


// suggestions.forEach(suggestion =>{
// 	suggestion.addEventListener('click', () => {
// 		if (suggestion.focus() && suggestion.textContent === "Brazzaville".trim()) {
// 			console.log('Correct!!');
// 		}else {
// 			console.log('False!!');
// 		}
		
// 	})
// })



answersContainer.forEach(answerContainer =>{
	answerContainer.addEventListener('focus', () =>{
		const suggestion = answerContainer.querySelector(".suggestion");
		if (suggestion.textContent === 'Brazzaville') {
			answerContainer.classList.add('isTrue');
		}else {
			answerContainer.classList.add('isFalse');
		}
		nextBtn.classList.add('nextBtnIsOn');
	})
})



quitBtn.addEventListener("click", () =>{
	nextChangingPage(main_page, accueil_page);
})








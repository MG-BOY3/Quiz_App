
const questionNumber = document.querySelector(".questionNumber");
const jauge = document.querySelector(".jauge");

const questionContainer = document.querySelector(".questionContainer");
const answersContainer = document.querySelectorAll(".answerContainer");

const quitBtn = document.querySelector('.quitBtn');
const nextBtn = document.querySelector('.nextBtn');
const btnsContainer = document.querySelector('.quitAndNextBtn');

const categoryLogo = document.querySelector('.categoryLogo');
const currentCategorycontent = document.querySelector('.currentCategorycontent');
const scoreLogo = document.querySelector('.scoreLogo');
const currentScoreContent = document.querySelector('.currentScoreContent');

// _____About_the_stats_result_____

let statsResult = {
	"goodAnswers": 0,
	"wrongAnswer": 0,
	"totalUsedTime": 0,
}

function updateQuestionNumber() {
	questionNumber.textContent++;
}

//______About_The_Progress_Bar________//
// const timeContainer = document.querySelector(".timeContainer");
// let timeLeft = document.querySelector(".currentSeconde");
const underBgCircle = document.querySelector('.underBgCircle');
const progressCircle = document.querySelector('.progressCircle');
const timeLeft = document.querySelector('.timeLeft');

const circumference = progressCircle.getTotalLength();
const totalTime = 20000;
let startTime = null;
let animationId = null;
let timerRunning = false;

progressCircle.style.strokeDasharray = circumference;
progressCircle.style.strokeDashoffset = 0;

function updateProgressBar(progress) {
    const offset = circumference * progress;
    progressCircle.style.strokeDashoffset = offset;
}

function updateTimer(elapsed) {
    const remainingTime = Math.ceil((totalTime - elapsed) / 1000);
    if (remainingTime < 10) {
    	progressCircle.style.stroke = 'red';
    }else if (remainingTime < 6) {
    	progressCircle.style.stroke = 'red';
    }
    timeLeft.textContent = Math.max(remainingTime, 0);
    // console.log(remainingTime);
    statsResult['totalUsedTime'] += remainingTime;
}

function startTimer() {
    startTime = null;
    timerRunning = true;

    animationId = requestAnimationFrame(animate);
}

function animate(timestamp) {

    if (!timerRunning) {
        return;
    }

    if (startTime === null) {
        startTime = timestamp;
    }

    const elapsed = timestamp - startTime;

    const progress = Math.min(
        elapsed / totalTime,
        1
    );

    updateProgressBar(progress);
    updateTimer(elapsed);
    // console.log(totalTime - elapsed);

    if (progress < 1) {
        animationId = requestAnimationFrame(animate);
    } else {
        timerRunning = false;
        showingCorrectAnswer();
        ring("quizmind_mauvaise_reponse");
        statsResult['wrongAnswer']++;
        counter++;

        if (counter === 5) {
			creatingShowingResultPageBtn();
			return;
		}
    }
}

function stopTimer() {
    timerRunning = false;

    if (animationId !== null) {
        cancelAnimationFrame(animationId);
    }
}

function resetProgressBar() {
	progressCircle.style.strokeDasharray = circumference;
	progressCircle.style.strokeDashoffset = 0;
	progressCircle.style.stroke = "var(--violetColorUsed)";
	startTime = null;
	requestAnimationFrame(animate);
}

function resetFromScratch() {
	questionNumber.textContent = 1;
	//_About_the_question_jauge
	jauge.style.width = "20%";
	addingWidthVar = 40;

	fillingQuestionAndAnswers(currentTopic);
	nextBtn.classList.remove('nextBtnIsOn');
	questionCounter = 0;
	currentScoreContent.textContent = 0;

	// __About_The_Progress_Bar__
	progressCircle.style.strokeDasharray = circumference;
	progressCircle.style.strokeDashoffset = 0;
	progressCircle.style.stroke = "var(--violetColorUsed)";
	stopTimer();
	startTime = null;
}

// _________FUNCTIONS___________//

function categoryChosenLogo(categoryName) {
	const logoSvgTab = [
		`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  			<path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
		</svg>`,
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
  			<path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM8.547 4.505a8.25 8.25 0 1 0 11.672 8.214l-.46-.46a2.252 2.252 0 0 1-.422-.586l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.211.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.654-.261a2.25 2.25 0 0 1-1.384-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.279-2.132Z" clip-rule="evenodd" />
		</svg>`,
		`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain-icon lucide-brain">
			<path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"/><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.464"/><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.464"/><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"/>
		</svg>`,
		`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-book-search-icon lucide-book-search">
			<path d="M11 22H5.5a1 1 0 0 1 0-5h4.501"/><path d="m21 22-1.879-1.878"/><path d="M3 19.5v-15A2.5 2.5 0 0 1 5.5 2H18a1 1 0 0 1 1 1v8"/><circle cx="17" cy="18" r="3"/>
		</svg>`,
	];

	const logoWithDesc = {
		sciences: logoSvgTab[0],
		geography: logoSvgTab[1],
		'general knowledge': logoSvgTab[2],
		'art & litterature': logoSvgTab[3]
	};

	categoryLogo.innerHTML = `
		<div>
			${logoWithDesc[categoryName]}
		</div> 
	`;
	currentCategorycontent.textContent = categoryName;
}


function correctAnswerLogoAdded(answerContainer) {
	if (answerContainer.querySelector('.correctAnswerLogoContainer')) {
		return;
	}
	answerContainer.innerHTML += ` 
		<div class="correctAnswerLogoContainer">
			<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-icon lucide-check">
				<path d="M20 6 9 17l-5-5"/>
			</svg>
		</div>
	`;
}


function wrongAnswerLogoAdded(answerContainer) {
	if (answerContainer.querySelector('.wrongAnswerLogoContainer')) {
		return;
	}
	answerContainer.innerHTML += ` 
		<div class="wrongAnswerLogoContainer">
			<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x-icon lucide-x">
				<path d="M18 6 6 18"/>
				<path d="m6 6 12 12"/>
			</svg>
		</div>
	`;
}

const ring = (songName) => {
	const audio = new Audio();
	// audio.src = "/assets/songs/quizmind_mauvaise_reponse.wav";
	audio.src = `/assets/songs/${songName}.wav`;
	audio.play();
}

function removeCorrect_or_wrongLogo() {
	answersContainer.forEach(option => {
		if (option.querySelector(".correctAnswerLogoContainer")) {
			const correctAnswerLogo = option.querySelector(".correctAnswerLogoContainer");
			correctAnswerLogo.remove();
		}

		if (option.querySelector(".wrongAnswerLogoContainer")) {
			const wrongAnswerLogo = option.querySelector(".wrongAnswerLogoContainer");
			wrongAnswerLogo.remove();
		}
	})
}


function creatingShowingResultPageBtn() {
	
	btnsContainer.innerHTML = ` 
		<button class="showingResultBtnStyles">
			<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  				<path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
			</svg>
			<span>Show Result</span>
		</button>`;

	btnsContainer.style.justifyContent = 'center';
	const resultBtn = btnsContainer.querySelector(".showingResultBtnStyles");

    resultBtn.addEventListener("click", () =>{
    	// ring("quizmind_xp_gagne");
    	navigateToNextPage('result');
    	currentPageTitle.textContent = "Result stats";
    	categoryChosenContent.textContent = currentTopic;
    	updateScoreBarProgress(statsResult['goodAnswers']);
    	fillingStatsResult();
    });
}


function updateJauge(addingWidth) {
	jauge.style.width = `${addingWidth}%`;
}

function fillingQuestionAndAnswers(category) {
	allDataAboutThisCategory = dataAboutThisCategory(category);

	questionContainer.textContent = `${allDataAboutThisCategory.question}`;
	// console.log(questionContainer.textContent);
	for (let i = 0; i < answersContainer.length; i++) {
		const suggestion = answersContainer[i].querySelector(".suggestion");
		suggestion.textContent = `${allDataAboutThisCategory.options[i]}`;
	}
}

function showingCorrectAnswer() {
	answersContainer.forEach(answerContainer =>{
		const suggestion = answerContainer.querySelector(".suggestion");
		if (suggestion.textContent === allDataAboutThisCategory.correctAnswer) {
			optionSelected = true;
			answerContainer.classList.add('selected', 'isTrue');
			correctAnswerLogoAdded(answerContainer);
			nextBtn.classList.add("nextBtnIsOn");
		}
	})
}

function backMoveRemove() {
	answersContainer.forEach(answerContainer =>{
		answerContainer.classList.remove(
			'selected',
			'isTrue',
			'isFalse'
		);
	});
}

// _________EVENTS__________//


let optionSelected = false; let counter = 0;
answersContainer.forEach(answerContainer =>{

	answerContainer.addEventListener('mouseenter', () =>{
		answerContainer.classList.add('litleBackMove');
	})



	answerContainer.addEventListener('click', () =>{

		if (optionSelected) {
			return;
		}

		optionSelected = true;
		answerContainer.classList.add('selected');
		const suggestion = answerContainer.querySelector(".suggestion");

		if (suggestion.textContent === allDataAboutThisCategory.correctAnswer) {

			answerContainer.classList.add('isTrue');
			correctAnswerLogoAdded(answerContainer);
			currentScoreContent.textContent = (Number(currentScoreContent.textContent) + 20);
			statsResult['goodAnswers']++;
			ring('quizmind_bonne_reponse');
		}else {
			answerContainer.classList.add('isFalse');
			wrongAnswerLogoAdded(answerContainer);
			ring("quizmind_mauvaise_reponse");
			statsResult['wrongAnswer']++;

			showingCorrectAnswer();
		}
		stopTimer();
		counter++;

		if (counter === 5) {
			creatingShowingResultPageBtn();
			console.log(statsResult);
			return;
		}
		nextBtn.classList.add('nextBtnIsOn');
	})
})


// ________Back_to_accueil_page________//

// quitBtn.addEventListener("click", () =>{
// 	navigateToPrevPage(accueil_page);
// 	currentPageTitle.textContent = "Acceuil"
// 	resetFromScratch();
// })


let addingWidthVar = 40;
nextBtn.addEventListener("click", () =>{
	updateQuestionNumber();
	fillingQuestionAndAnswers(currentTopic);
	updateJauge(addingWidthVar);
	addingWidthVar += 20;
	optionSelected = false;

	removeCorrect_or_wrongLogo();
	backMoveRemove();
	resetProgressBar();
	startTimer();
	
	nextBtn.classList.remove("nextBtnIsOn");
});









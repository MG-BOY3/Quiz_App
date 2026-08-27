
const categoryChosenContent = document.querySelector('.categoryChosenContent');

// _____About_the_score_barProgress______//
const scoreResultContainer = document.querySelector('.scoreResultContainer');

// ___About_the_stats_result______//
const goodAnswersNumber = document.querySelector('.goodAnswersNumber');
const badAnswersNumber = document.querySelector('.badAnswersNumber');
const pointsNumber = document.querySelector('.pointsNumber');
const usedTime = document.querySelector('.usedTime');
const score = document.querySelector('.score');

function fillingStatsResult() {
	goodAnswersNumber.textContent = `${statsResult.goodAnswers}`;
	badAnswersNumber.textContent = `${statsResult.wrongAnswer}`;
	pointsNumber.textContent = `${currentScoreContent.textContent} pts`;
	// usedTime.textContent = ``;
	score.textContent = `${statsResult.goodAnswers}`;
}

function updateScoreBarProgress(goodAnswersFound) {
	let progress = (goodAnswersFound / 5);
	let angle = (progress * 100) * 3.6;
	console.log(angle);
	scoreResultContainer.style.background = `
		conic-gradient(
       		var(--violetColorUsed), turquoise, var(--violetColorUsed) ${angle}deg,
        	#E6E6E6 0deg
    	)`;
}





























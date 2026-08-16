
const pages = {
    home: document.getElementById("homePage"),
    quiz: document.querySelector("#quizPage"),
    result: document.querySelector("#resultPage")
};

console.log(pages);

let currentPage = "home";

function navigateTo(nextPage) {

    const current = pages[currentPage];
    const next = pages[nextPage];

    if (currentPage === nextPage) {
        return;
    }

    current.classList.remove("active");
    current.classList.add("exit-left");

    next.classList.add("active");

    currentPage = nextPage;
}







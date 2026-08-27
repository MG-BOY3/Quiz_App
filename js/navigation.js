
const pages = {
    home: document.querySelector("#accueil_page"),
    quiz: document.querySelector("#main_page"),
    result: document.querySelector("#result_page")
};


let currentPage = "home";

function navigateToNextPage(nextPage) {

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


// function navigateToPrevPage(prevPage) {

//     const current = pages[currentPage];
//     const prev = pages[prevPage];

//     if (currentPage === prevPage) {
//         return;
//     }

//     current.classList.remove("active");
//     current.classList.add("entry-left");

//     prev.classList.add("active");

//     currentPage = prevPage;
// }





document.addEventListener("scroll", (event) => {
    let lastScrollPosition = window.scrollY;
    console.log(lastScrollPosition);
});

function onLinkClick(e) {
    let dialog = document.querySelector("dialog");
    dialog.showModal();
    document.querySelector("#gdpr").blur();
    /* dialog.scrollTo(0, 0); */

}

function closeModal() {
    let dialog = document.querySelector("dialog");
    dialog.close();
}
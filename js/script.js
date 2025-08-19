const wrapper = document.querySelector(".wrapper");
const loginLink = document.querySelector(".login-link");
const registerLink = document.querySelector(".register-link");
const btnPopup = document.querySelector(".btnlogin_popup");
const iconClose = document.querySelector(".icon-close");

if (registerLink) {
    registerLink.addEventListener("click", (e) => {
        e.preventDefault();
        wrapper.classList.add("active");
    });
}

if (loginLink) {
    loginLink.addEventListener("click", (e) => {
        e.preventDefault();
        wrapper.classList.remove("active");
    });
}

if (btnPopup) {
    btnPopup.addEventListener("click", () => {
        wrapper.classList.add("active-popup");
        wrapper.classList.remove("active"); // всегда открываем логин по умолчанию
    });
}

if (iconClose) {
    iconClose.addEventListener("click", () => {
        wrapper.classList.remove("active-popup");
    });
}

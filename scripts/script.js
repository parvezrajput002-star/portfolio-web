const Menu = document.querySelector("#Toggle");
const Menu_list = document.querySelector(".toggle-list");

Menu.addEventListener("click", (e) => {
    e.stopPropagation()
    Menu_list.classList.toggle("active");
});

document.addEventListener("click", (e) => {
    if (!Menu_list.contains(e.target)) {
        Menu_list.classList.remove("active")
    }
})
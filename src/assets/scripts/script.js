const openMenu = document.getElementById("open-menu");
const menuList = document.getElementById("menu-list");

openMenu.addEventListener("click", () => {
  menuList.classList.toggle("hidden");
});

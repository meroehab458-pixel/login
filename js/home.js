const heading = document.querySelector("#userName");
const logoutBtn = document.querySelector(".logout");

let users = JSON.parse(localStorage.getItem("users"));

const userLoginIndex = localStorage.getItem("indexUserLogin");

heading.innerText = `Welcome ${users[userLoginIndex].name}`;

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("indexUserLogin");
  window.open("../index.html", "_self");
});

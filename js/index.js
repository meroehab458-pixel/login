const userEmail = document.querySelector('input[type="email"]');
const userPass = document.querySelector('input[type="password"]');
const signInBtn = document.querySelector("button");

const users = JSON.parse(localStorage.getItem("users"));

signInBtn.addEventListener("click", function () {
  let userData = {
    email: userEmail.value.trim(),
    password: userPass.value.trim(),
  };

  // users [  {}  ,  { },  {}]
  let indexUser = users.findIndex(
    (user) => user.email == userData.email && user.password == userData.password
  );

  localStorage.setItem("indexUserLogin", indexUser);
  window.open("./pages/home.html", "_self");
});

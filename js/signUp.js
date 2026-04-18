const userName = document.querySelector('input[type="text"]');
const userEmail = document.querySelector('input[type="email"]');
const userPass = document.querySelector('input[type="password"]');
const signUpBtn = document.querySelector("button");
const message = document.querySelector("#message");

const regexName = /^[a-zA-Z]{3,15}$/;
const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const regexPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
// Minimum eight characters, at least one letter and one number:

let users = JSON.parse(localStorage.getItem("users")) || [];

function validData() {
  if (
    regexName.test(userName.value.trim()) &&
    regexEmail.test(userEmail.value.trim()) &&
    regexPassword.test(userPass.value.trim())
  ) {
    return true;
  }

  return false;
}

signUpBtn.addEventListener("click", function () {
  if (
    userName.value.trim() == "" ||
    userEmail.value.trim() == "" ||
    userPass.value.trim() == ""
  ) {
    message.innerText = "all input is required";
    return;
  }

  let isValidData = validData();

  if (!isValidData) {
    message.innerText = "Not Valid Data";
    return;
  }

  // check email exist before
  //   HOF  some
  let isUserExist = users.some((user) => user.email == userEmail.value.trim());

  if (isUserExist) {
    message.innerText = "User Already Exist Before - Login";

    if (message.classList.contains("text-success")) {
      message.classList.replace("text-success", "text-danger");
    }

    setTimeout(() => {
      window.open("../index.html", "_self");
    }, 1000);
    return;
  }

  const user = {
    name: userName.value,
    email: userEmail.value,
    password: userPass.value,
  };

  users.push(user);
  if (message.classList.contains("text-danger")) {
    message.classList.replace("text-danger", "text-success");
  }
  message.innerText = "success";
  localStorage.setItem("users", JSON.stringify(users));

  console.log(user);
});

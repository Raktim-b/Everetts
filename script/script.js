const formInput = document.querySelector(".form-input");
const nameInput = document.getElementById("nameInput");
const phoneInput = document.getElementById("phoneInput");
const emailInput = document.getElementById("emailInput");
// const messageInput = document.getElementById("messageInput");
const btn = document.querySelector(".fa-bars");
const list = document.querySelector(".toggle-list");
let nav = false;
function showlist() {
  if (nav == false) {
    list.style.display = "block";
    nav = true;
  } else {
    list.style.display = "none";
    nav = false;
  }
}
const re =
  /^[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]{0,62}[a-zA-Z0-9])?@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.com$/;

const error = document.createElement("p");

error.style.color = "Red";
function submitForm(e) {
  e.preventDefault();
  console.log(re.test(emailInput.value));
  if (!re.test(emailInput.value)) {
    error.innerText = "Not a valid email address";
    emailInput.insertAdjacentElement("beforebegin", error);
  }

  if (phoneInput.value.length < 10) {
    error.innerText = "Not a valid number";
    // alert("Not a valid number");
    phoneInput.insertAdjacentElement("beforebegin", error);
  }
  console.log(
    nameInput.value + " : " + phoneInput.value + " : " + emailInput.value
  );
}
formInput.addEventListener("submit", submitForm);
btn.addEventListener("click", showlist);

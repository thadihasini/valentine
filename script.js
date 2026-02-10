let messages = [
  "No 😢",
  "Are you sure?",
  "Pookie please...",
  "Think again 🥺",
  "Last chance 💔"
];

let messageIndex = 0;

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  let currentSize = window.getComputedStyle(yesButton).fontSize;
  yesButton.style.fontSize = (parseFloat(currentSize) * 1.4) + "px";
}

function handleYesClick() {
  window.location.href = "yes_page.html";
}

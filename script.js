const recommendationForm = document.getElementById("recommendation-form");
const recommenderNameInput = document.getElementById("recommender-name");
const recommendationTextInput = document.getElementById("recommendation-text");
const recommendationsList = document.getElementById("recommendations-list");

const popupOverlay = document.getElementById("popup-overlay");
const popupMessage = document.getElementById("popup-message");
const closePopupBtn = document.getElementById("close-popup-btn");

function showPopup(message) {
  popupMessage.textContent = message;
  popupOverlay.classList.remove("hidden");
}
function hidePopup() {
  popupOverlay.classList.add("hidden");
}
recommendationForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = recommendationTextInput.value.trim();
  const name = recommenderNameInput.value.trim();
  if (!text) {
    return;
  }
  const card = document.createElement("div");
  card.className = "recommendation-card";
  const quote = document.createElement("p");
  quote.textContent = `"${text}"`;
  card.appendChild(quote);
  if (name) {
    const author = document.createElement("span");
    author.className = "author";
    author.textContent = `- ${name}`;
    card.appendChild(author);
  }
  recommendationsList.appendChild(card);
  recommendationForm.reset();
  showPopup("Thank you for submitting a recommendation!");
});
closePopupBtn.addEventListener("click", hidePopup);
popupOverlay.addEventListener("click", function (event) {
  if (event.target === popupOverlay) {
    hidePopup();
  }
});
const wishButton = document.querySelector("#wish-button");
const wishMessage = document.querySelector("#wish-message");

wishButton.addEventListener("click", () => {
  wishMessage.hidden = false;
  wishButton.textContent = "Wish granted";
  wishButton.setAttribute("aria-expanded", "true");
  wishButton.disabled = true;

  const colors = ["#f0c886", "#eea8b8", "#c9b8ef", "#fffaf4"];
  for (let index = 0; index < 70; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.setProperty("--confetti-x", `${Math.random() * 100}vw`);
    piece.style.setProperty("--confetti-delay", `${Math.random() * 0.8}s`);
    piece.style.setProperty("--confetti-duration", `${2.5 + Math.random() * 2}s`);
    piece.style.setProperty("--confetti-color", colors[index % colors.length]);
    piece.style.setProperty("--confetti-spin", `${Math.random() * 720 - 360}deg`);
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
});

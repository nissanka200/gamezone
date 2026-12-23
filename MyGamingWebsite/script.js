
console.log("GameZone Website Loaded!");

function welcome() {
  alert("Welcome to GameZone! 🎮");
}

document.querySelectorAll(".game a").forEach(button => {
  button.addEventListener("click", function(event) {
    const link = this.getAttribute("href");

    if (!link.startsWith("games/")) {
      return;
    }
  });
});

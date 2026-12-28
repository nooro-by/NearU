

document.addEventListener("DOMContentLoaded", function () {

  // Welcome message
  console.log("Welcome to NearU! 💜");

  // Invite your best friend
  const inviteBtn = document.getElementById("inviteBtn");

  if (inviteBtn) {
    inviteBtn.addEventListener("click", function () {
      const message = "Join me on NearU! 💜 A little world for us to hang out together.";
      alert(message);
    });
  }

  // Activity buttons
  const activities = document.querySelectorAll(".activity");

  activities.forEach(function (button) {
    button.addEventListener("click", function () {
      const activity = button.dataset.name;

      alert(
        "Welcome to " + activity + "! 🌷\n\nThis feature is coming soon to NearU."
      );
    });
  });

  // Daily question
  const answerBtn = document.getElementById("answerBtn");

  if (answerBtn) {
    answerBtn.addEventListener("click", function () {
      const answer = prompt(
        "Where would you love to travel with your best friend? 💕"
      );

      if (answer && answer.trim() !== "") {
        alert("Your answer: " + answer + "\n\nWhat a lovely dream! ✨");
      }
    });
  }

  // Bottom navigation
  const navButtons = document.querySelectorAll(".bottom-nav button");

  navButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const section = button.innerText.trim();

      alert(section + " section is coming soon! 💜");
    });
  });

});

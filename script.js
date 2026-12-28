
document.addEventListener("DOMContentLoaded", function () {

  // 1. INVITE YOUR BEST FRIEND
  const inviteBtn = document.getElementById("inviteBtn");

  if (inviteBtn) {
    inviteBtn.addEventListener("click", async function () {

      const inviteData = {
        title: "Join me on NearU! 💜",
        text: "Let's hang out, play games and make memories together!",
        url: "https://nooro-by.github.io/NearU/"
      };

      if (navigator.share) {
        try {
          await navigator.share(inviteData);
        } catch (error) {
          if (error.name !== "AbortError") {
            alert("Unable to share right now. Please try again!");
          }
        }
      } else {
        alert("Copy this link and send it to your friend: " + inviteData.url);
      }

    });
  }

  // 2. ACTIVITY BUTTONS
  // Exclude the invite button so it doesn't get two click handlers.
  const activityButtons = document.querySelectorAll(
    ".activity-btn:not(#inviteBtn)"
  );

  activityButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      alert(button.textContent.trim() + " is coming soon on NearU! 💜");
    });
  });

  // 3. DAILY QUESTION
  const dailyQuestionBtn = document.getElementById("dailyQuestionBtn");

  if (dailyQuestionBtn) {
    dailyQuestionBtn.addEventListener("click", function () {
      alert("Today's question: What is your favourite memory of us? 💗");
    });
  }

  // 4. BOTTOM NAVIGATION
  const navButtons = document.querySelectorAll(".nav-btn");

  navButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      alert(button.textContent.trim() + " section is coming soon! ✨");
    });
  });

});


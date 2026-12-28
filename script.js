
document.addEventListener("DOMContentLoaded", function () {

  // 1. Invite your best friend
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
        try {
          await navigator.clipboard.writeText(inviteData.url);
          alert("NearU link copied! Send it to your friend. 💌");
        } catch (error) {
          alert("Copy this link: " + inviteData.url);
        }
      }
    });
  }

  // 2. Other activity buttons
  const activityButtons = document.querySelectorAll(".activity-btn");

  activityButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const activity = button.textContent.trim();
      alert(activity + " is coming soon on NearU! 💜");
    });
  });

  // 3. Daily question
  const dailyQuestionBtn = document.getElementById("dailyQuestionBtn");

  if (dailyQuestionBtn) {
    dailyQuestionBtn.addEventListener("click", function () {
      alert("Today's question: What is your favourite memory of us? 💗");
    });
  }

  // 4. Bottom navigation
  const navButtons = document.querySelectorAll(".nav-btn");

  navButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const section = button.textContent.trim();
      alert(section + " section is coming soon! ✨");
    });
  });

});


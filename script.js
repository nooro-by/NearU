
document.addEventListener("DOMContentLoaded", function () {

  // 1. INVITATION SHARING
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
            alert("Unable to share right now!");
          }
        }
      } else {
        alert("Share this link: " + inviteData.url);
      }
    });
  }

  // 2. FRIEND CONNECTION DEMO
  const connectBtn = document.getElementById("connectBtn");
  const friendCode = document.getElementById("friendCode");
  const connectionMessage =
    document.getElementById("connectionMessage");
  const friendStatus = document.getElementById("friendStatus");

  if (connectBtn) {
    connectBtn.addEventListener("click", function () {

      const code = friendCode.value.trim();

      if (!code) {
        connectionMessage.textContent =
          "Please enter a friend code first. 💗";
        return;
      }

      connectionMessage.textContent =
        "This is a demo. Real friend verification is coming soon! 💜";

      friendStatus.textContent =
        "Connection code entered: " + code;
    });
  }

  // 3. ACTIVITY BUTTONS
  const activityButtons =
    document.querySelectorAll(".activity-btn");

  activityButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      alert(button.textContent.trim() +
        " is coming soon on NearU! 💜");
    });
  });

  // 4. DAILY QUESTION
  const dailyQuestionBtn =
    document.getElementById("dailyQuestionBtn");

  if (dailyQuestionBtn) {
    dailyQuestionBtn.addEventListener("click", function () {
      alert("What is your favourite memory of us? 💗");
    });
  }

  // 5. PROFILE BUTTON
  const profileBtn = document.getElementById("profileBtn");

  if (profileBtn) {
    profileBtn.addEventListener("click", function () {
      alert("Your NearU profile space is coming soon! ✨");
    });
  }

  // 6. BOTTOM NAVIGATION
  const navButtons = document.querySelectorAll(".nav-btn");

  navButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const section = button.dataset.section;
      const target = document.getElementById(section);

      if (section === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        alert("This section is coming soon! 💜");
      }
    });
  });

});


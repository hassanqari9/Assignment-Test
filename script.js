let TIME_LEFT = 24 * 60 * 60 * 1000;

let countdownInterval;

function startTimer() {
  const targetTime = new Date().getTime() + TIME_LEFT;

  countdownInterval = setInterval(function() {
    const now = new Date().getTime();
    const timeLeft = targetTime - now;

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days.toString().padStart(2, "0");
    document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
    document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
    document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");

    const saleDays = document.getElementById("days-sale");
    if (saleDays) {
      saleDays.textContent = days.toString().padStart(2, "0");
      document.getElementById("hours-sale").textContent = hours.toString().padStart(2, "0");
      document.getElementById("minutes-sale").textContent = minutes.toString().padStart(2, "0");
      document.getElementById("seconds-sale").textContent = seconds.toString().padStart(2, "0");
    }

    if (timeLeft < 0) {
      clearInterval(countdownInterval);
      document.getElementById("days").textContent = "00";
      document.getElementById("hours").textContent = "00";
      document.getElementById("minutes").textContent = "00";
      document.getElementById("seconds").textContent = "00";

      if (saleDays) {
        saleDays.textContent = "00";
        document.getElementById("hours-sale").textContent = "00";
        document.getElementById("minutes-sale").textContent = "00";
        document.getElementById("seconds-sale").textContent = "00";
      }

      document.querySelector(".countdown-text").textContent = "Giveaway Has Ended!";
    }
  }, 1000);
}

document.addEventListener("DOMContentLoaded", function () {
  startTimer();

  const ctaButtons = document.querySelectorAll(".cta-button");
  ctaButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const originalText = this.textContent;
      this.textContent = "Processing...";
      this.disabled = true;

      setTimeout(() => {
        this.textContent = originalText;
        this.disabled = false;
        alert("Payment processing would be implemented here");
      }, 2000);
    });
  });

  const unlockButton = document.querySelector(".unlock-discounts-button");
  if (unlockButton) {
    unlockButton.addEventListener("click", function (e) {
      e.preventDefault();
      const packagesSection = document.getElementById("packages");
      if (packagesSection) {
        packagesSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
});

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { debounce };
}

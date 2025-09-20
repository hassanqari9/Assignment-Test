// Optimized countdown timer with better performance and error handling
class CountdownTimer {
  constructor(targetDate, elements) {
    this.targetDate = targetDate;
    this.elements = elements;
    this.intervalId = null;
    this.isRunning = false;
  }

  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    this.updateDisplay();
    this.intervalId = setInterval(() => this.updateDisplay(), 1000);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
  }

  updateDisplay() {
    const now = new Date().getTime();
    const distance = this.targetDate - now;

    if (distance < 0) {
      this.handleExpired();
      return;
    }

    const timeValues = this.calculateTimeValues(distance);
    this.updateElements(timeValues);
  }

  calculateTimeValues(distance) {
    return {
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((distance % (1000 * 60)) / 1000)
    };
  }

  updateElements(timeValues) {
    Object.entries(timeValues).forEach(([unit, value]) => {
      const element = this.elements[unit];
      if (element) {
        element.textContent = this.formatNumber(value);
      }
    });
  }

  handleExpired() {
    this.stop();
    Object.values(this.elements).forEach(element => {
      if (element) element.textContent = "00";
    });

    // Update countdown text if it exists
    const countdownText = document.querySelector(".countdown-text");
    if (countdownText) {
      countdownText.textContent = "Giveaway Has Ended!";
    }
  }

  formatNumber(num) {
    return num.toString().padStart(2, "0");
  }
}

// Initialize timers when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Set countdown to 24 hours from now
  const countDownDate = new Date().getTime() + 24 * 60 * 60 * 1000;

  // Main countdown timer elements
  const mainTimerElements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };

  // Sale timer elements (if they exist)
  const saleTimerElements = {
    days: document.getElementById("days-sale"),
    hours: document.getElementById("hours-sale"),
    minutes: document.getElementById("minutes-sale"),
    seconds: document.getElementById("seconds-sale")
  };

  // Create and start main timer
  const mainTimer = new CountdownTimer(countDownDate, mainTimerElements);
  mainTimer.start();

  // Create and start sale timer (if elements exist)
  if (saleTimerElements.days) {
    const saleTimer = new CountdownTimer(countDownDate, saleTimerElements);
    saleTimer.start();
  }

  // Add button event listeners for better UX
  const ctaButtons = document.querySelectorAll('.cta-button');
  ctaButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      // Add loading state
      const originalText = this.textContent;
      this.textContent = 'Processing...';
      this.disabled = true;

      // Simulate processing (replace with actual payment logic)
      setTimeout(() => {
        this.textContent = originalText;
        this.disabled = false;
        alert('Payment processing would be implemented here');
      }, 2000);
    });
  });

  // Add smooth scrolling for better UX
  const unlockButton = document.querySelector('.unlock-discounts-button');
  if (unlockButton) {
    unlockButton.addEventListener('click', function(e) {
      e.preventDefault();
      const packagesSection = document.getElementById('packages');
      if (packagesSection) {
        packagesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
});

// Utility function for future enhancements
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

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CountdownTimer, debounce };
}

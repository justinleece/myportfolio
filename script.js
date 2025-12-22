// You can add interactive JavaScript elements here later.
// For example, a simple scroll-to-top button or form validation.
const textElement = document.getElementById('typewriter-text');
const textToType = "Justin Lee";
let charIndex = 0;
const typingSpeed = 200; // milliseconds per character

function type() {
  if (charIndex < textToType.length) {
    textElement.textContent += textToType.charAt(charIndex);
    charIndex++;
    setTimeout(type, typingSpeed);
  } else {
    // Reset for a nonstop loop
    charIndex = 0;
    textElement.textContent = ''; // Clear the text
    setTimeout(type, typingSpeed * 5); // Add a slight pause before restarting
  }
}

// Start the effect
document.addEventListener('DOMContentLoaded', (event) => {
    type();
});
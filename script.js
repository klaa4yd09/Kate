/**
 * Triggers the SVG SMIL animations
 */
function bloomFlower() {
  // Select all animation elements inside the SVG
  const animations = document.querySelectorAll(".anim");

  // Start each animation sequence
  animations.forEach((anim) => {
    if (typeof anim.beginElement === "function") {
      anim.beginElement();
    }
  });
}

// Add event listener once the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("bloom-btn");
  if (btn) {
    btn.addEventListener("click", bloomFlower);
  }
});

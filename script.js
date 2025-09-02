// Animate skill bars when page loads
document.addEventListener("DOMContentLoaded", () => {
  const skillBars = document.querySelectorAll(".skill-bar");
  skillBars.forEach(bar => {
    let skillValue = bar.getAttribute("data-skill");
    bar.style.width = skillValue + "%";
  });
});

// Smooth scroll for navbar links
document.querySelectorAll("nav ul li a").forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
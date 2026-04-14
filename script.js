// Check if dark mode is already set in localStorage
const darkModeToggle = document.getElementById("darkModeToggle");
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "dark") {
  document.body.classList.add("dark-mode");
  darkModeToggle.textContent = "🌕";  // Change the icon to sun when dark mode is active
} else {
  darkModeToggle.textContent = "🌙";  // Change the icon to moon for light mode
}

// Toggle Dark Mode
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");  // Save the dark mode preference
    darkModeToggle.textContent = "🌕";  // Change the icon to sun
  } else {
    localStorage.setItem("theme", "light");  // Save the light mode preference
    darkModeToggle.textContent = "🌙";  // Change the icon to moon
  }
});


// Smooth scroll when clicking on the navigation
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

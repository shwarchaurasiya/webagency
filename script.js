// Greet Button Function
document.getElementById("greetBtn").addEventListener("click", () => {
  alert("👋 Hello! Welcome to WebAgency!");
});

// Smooth scroll to contact section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Handle form submit
function submitForm(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  alert(`Thanks, ${name}! Your message has been sent ✅`);
  event.target.reset();
}

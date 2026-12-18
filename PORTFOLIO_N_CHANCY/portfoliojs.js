const toggleForm = document.getElementById("voletder");
const contactForm = document.getElementById("FormulaireContact");

toggleForm.addEventListener("click", function() {
    contactForm.classList.toggle("active");
});
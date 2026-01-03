// Reveal elements on scroll
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);

// Auto-select package when clicking pricing buttons
function selectPackage(name) {
    const selector = document.getElementById('packageSelect');
    selector.value = name;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Form Submission handling
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const cafe = document.getElementById('cafeName').value;
    alert(`Thank you ${cafe}! Your inquiry has been sent to The Pour Lab. I will contact you soon.`);
    this.reset();
});

// Run once on load
reveal();
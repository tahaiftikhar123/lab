const filterButtons = document.querySelectorAll(".filter-button");
const projects = document.querySelectorAll(".project");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        projects.forEach((project) => {
            const matches = filter === "all" || project.dataset.category === filter;
            project.classList.toggle("hidden", !matches);
        });
    });
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = new FormData(contactForm).get("name").trim();
        formStatus.textContent = `Thanks, ${name}. Your message is ready to send to Taha.`;
        contactForm.reset();
    });
}

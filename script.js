document.documentElement.classList.add("js");

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 45, 280)}ms`;
  revealObserver.observe(item);
});

const reservationButton = document.querySelector(".button-full");

if (reservationButton) {
  reservationButton.addEventListener("click", () => {
    reservationButton.textContent = "Request Sent";
    reservationButton.disabled = true;
  });
}

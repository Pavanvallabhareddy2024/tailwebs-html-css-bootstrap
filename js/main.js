const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".solution-card, .latest-card, .support-logo").forEach((el) => {
  el.classList.add("fade-up");
  observer.observe(el);
});

const subscribeForm = document.querySelector(".subscribe-form");
if (subscribeForm) {
  subscribeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = subscribeForm.querySelector("button");
    const originalText = button.textContent;
    button.textContent = "Joined";
    button.disabled = true;
    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      subscribeForm.reset();
    }, 1200);
  });
}

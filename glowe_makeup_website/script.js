let bagCount = Number(localStorage.getItem("gloweBagCount") || 0);
function updateBag() {
  document.querySelectorAll("#bag-count").forEach(el => el.textContent = bagCount);
}
updateBag();
document.querySelectorAll("[data-add]").forEach(button => {
  button.addEventListener("click", () => {
    bagCount += 1;
    localStorage.setItem("gloweBagCount", bagCount);
    updateBag();
    const old = button.textContent;
    button.textContent = "Added ✓";
    setTimeout(() => button.textContent = old, 1100);
  });
});
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) toggle.addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll(".newsletter-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    alert("Thank you for joining the GLOWÉ letter!");
    form.reset();
  });
});
document.querySelectorAll(".contact-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    alert("Thanks! This is a demo form. No message was sent.");
    form.reset();
  });
});

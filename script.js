document.addEventListener("DOMContentLoaded", () => {
  const ctaBtn = document.getElementById("ctaBtn");
  const contactBtn = document.getElementById("contactBtn");

  if (ctaBtn) {
    ctaBtn.onclick = () => {
      alert("سيتم التواصل معك لتأكيد الاستشارة.");
    };
  }

  if (contactBtn) {
    contactBtn.onclick = () => {
      alert("تم استلام طلبك بنجاح!");
    };
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});

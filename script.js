document.addEventListener("DOMContentLoaded", () => {
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  reveals.forEach((el, index) => {
    const delay = Math.min(index * 0.08, 0.6);
    el.style.setProperty("--delay", `${delay}s`);
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  reveals.forEach((el) => observer.observe(el));

  const forms = document.querySelectorAll("form[data-wa-number]");
  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const number = form.getAttribute("data-wa-number");
      const data = new FormData(form);
      const lines = [];

      const name = (data.get("name") || "").toString().trim();
      const phone = (data.get("phone") || "").toString().trim();
      const course = (data.get("course") || "").toString().trim();
      const topic = (data.get("topic") || "").toString().trim();
      const message = (data.get("message") || "").toString().trim();

      if (name) lines.push(`الاسم: ${name}`);
      if (phone) lines.push(`الرقم: ${phone}`);
      if (course) lines.push(`الدورة: ${course}`);
      if (topic) lines.push(`المجال: ${topic}`);
      if (message) lines.push(`الرسالة: ${message}`);

      const text = encodeURIComponent(lines.join("\n"));
      const link = `https://wa.me/${number}?text=${text}`;

      window.location.href = link;
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailEl = document.getElementById("official-email");
    const nameEl = document.getElementById("name");
    const msgEl = document.getElementById("msg");
    if (!emailEl || !nameEl || !msgEl) return;
    const email = emailEl.textContent.trim();
    if (!email.includes("@") || email.startsWith("[")) return;
    const subject = encodeURIComponent(nameEl.value.trim());
    const body = encodeURIComponent(msgEl.value.trim());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  });
});
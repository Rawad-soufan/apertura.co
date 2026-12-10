const contactForm = document.querySelector("#contact-form");
const contactEmail = document.querySelector("[data-contact-email]").textContent.trim();

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const details = new FormData(contactForm);
  const subject = encodeURIComponent(details.get("subject").trim());
  const body = encodeURIComponent("Reply to: " + details.get("email") + "\r\n\r\n" + details.get("message"));
  document.querySelector("#contact-status").textContent = "Review and send the draft in your email app.";
  window.location.href = "mailto:" + contactEmail + "?subject=" + subject + "&body=" + body;
});

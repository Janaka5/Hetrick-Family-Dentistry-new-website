
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("active");

  const isOpen = navigation.classList.contains("active");

  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.innerHTML = isOpen
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// APPOINTMENT FORM

const appointmentForm = document.getElementById("appointmentForm");
const formMessage = document.getElementById("formMessage");

// Replace this with the clinic's confirmed appointment email.
const CLINIC_EMAIL = "YOUR_CLINIC_EMAIL@example.com";

appointmentForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!appointmentForm.checkValidity()) {
    appointmentForm.reportValidity();
    return;
  }

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const date = document.getElementById("date").value;
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !phone) {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  if (CLINIC_EMAIL === "YOUR_CLINIC_EMAIL@example.com") {
    formMessage.textContent =
      "Please configure the clinic's email address in script.js before using this form.";

    return;
  }

  const subject = encodeURIComponent("New Appointment Request");

  const body = encodeURIComponent(
    `New appointment request\n\n` +
    `Name: ${name}\n` +
    `Email: ${email}\n` +
    `Phone: ${phone}\n` +
    `Preferred Date: ${date || "Not specified"}\n` +
    `Service: ${service || "Not specified"}\n` +
    `Message: ${message || "None"}`
  );

  const mailtoLink =
    `mailto:${CLINIC_EMAIL}?subject=${subject}&body=${body}`;

  formMessage.textContent =
    "Opening your email application. Please review and send the request.";

  window.location.href = mailtoLink;
});

// SET MINIMUM APPOINTMENT DATE TO TODAY

const dateInput = document.getElementById("date");

const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// CURRENT YEAR IN FOOTER

document.querySelector(".copyright").innerHTML =
  `© ${new Date().getFullYear()} Hetrick Family Dentistry. All rights reserved.`;

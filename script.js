const modal = document.getElementById("modal");
const bookingForm = document.getElementById("booking-form");
const contactForm = document.getElementById("contact-form");
const guestName = document.getElementById("guest-name");
const roomType = document.getElementById("room-type");
const checkIn = document.getElementById("check-in");
const checkOut = document.getElementById("check-out");
const bookingTotal = bookingForm.querySelector(".booking-total");
const bookingStatus = bookingForm.querySelector(".form-status");
const contactStatus = contactForm.querySelector(".form-status");

const DAY_MS = 24 * 60 * 60 * 1000;
let lastTrigger = null;

function formatSom(amount) {
  // "1 920 000 so'm": groups of three digits, non-breaking spaces so a price never wraps.
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0so'm";
}

function isoDate(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function nightsBetween(from, to) {
  if (!from || !to) return 0;
  return Math.round((new Date(to) - new Date(from)) / DAY_MS);
}

function setStatus(el, message, type) {
  el.textContent = message;
  el.className = "form-status" + (type ? " " + type : "");
}

function updateTotal() {
  const nights = nightsBetween(checkIn.value, checkOut.value);
  const price = Number(roomType.selectedOptions[0].dataset.price);
  bookingTotal.textContent = nights > 0
    ? `${nights} night${nights === 1 ? "" : "s"} × ${formatSom(price)} = ${formatSom(nights * price)}`
    : "";
}

function openModal(room) {
  lastTrigger = document.activeElement;
  checkIn.min = isoDate(new Date());
  checkOut.min = checkIn.value || isoDate(new Date(Date.now() + DAY_MS));
  if (room) roomType.value = room;
  setStatus(bookingStatus, "");
  modal.hidden = false;
  document.body.classList.add("modal-open");
  updateTotal();
  guestName.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastTrigger) lastTrigger.focus();
}

document.querySelectorAll("[data-open-booking]").forEach((button) => {
  button.addEventListener("click", () => openModal(button.dataset.openBooking));
});

modal.querySelector("[data-close-booking]").addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

checkIn.addEventListener("change", () => {
  if (checkIn.value) {
    const next = isoDate(new Date(new Date(checkIn.value).getTime() + DAY_MS));
    checkOut.min = next;
    if (checkOut.value && checkOut.value < next) checkOut.value = next;
  }
  updateTotal();
});
checkOut.addEventListener("change", updateTotal);
bookingForm.addEventListener("input", () => setStatus(bookingStatus, ""));
contactForm.addEventListener("input", () => setStatus(contactStatus, ""));
roomType.addEventListener("change", updateTotal);

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = guestName.value.trim();
  const today = isoDate(new Date());
  const nights = nightsBetween(checkIn.value, checkOut.value);

  let error = "";
  if (!name) error = "Please enter your name.";
  else if (!checkIn.value || !checkOut.value) error = "Please choose check-in and check-out dates.";
  else if (checkIn.value < today) error = "Check-in cannot be in the past.";
  else if (nights < 1) error = "Check-out must be at least one night after check-in.";

  if (error) {
    setStatus(bookingStatus, error, "error");
    return;
  }

  const option = roomType.selectedOptions[0];
  const room = option.textContent.split(" — ")[0];
  const total = nights * Number(option.dataset.price);
  setStatus(
    bookingStatus,
    `Thank you, ${name}! ${room}, ${nights} night${nights === 1 ? "" : "s"} ` +
      `(${checkIn.value} → ${checkOut.value}), total ${formatSom(total)}. ` +
      "This is a demo, so no booking was sent.",
    "success"
  );
  bookingForm.reset();
  bookingTotal.textContent = "";
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email;
  const message = contactForm.elements.message.value.trim();

  let error = "";
  if (!name || !email.value.trim() || !message) error = "Please fill in your name, email and message.";
  else if (!email.checkValidity()) error = "Please enter a valid email address.";

  if (error) {
    setStatus(contactStatus, error, "error");
    return;
  }

  setStatus(contactStatus, `Thanks, ${name}! This is a demo, so your message was not sent anywhere.`, "success");
  contactForm.reset();
});

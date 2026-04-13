// client/app.js
import { registerEvent } from "./eventService.js";
import { EventEmitter } from "./observer.js";

const emitter = new EventEmitter();

const form = document.getElementById("eventForm");
const errorEl = document.getElementById("error");

function validate(date, tickets, terms) {
  const today = new Date();
  const selectedDate = new Date(date);

  if (selectedDate <= today) {
    return "Date must be in the future";
  }

  if (tickets < 1 || tickets > 5) {
    return "Tickets must be between 1 and 5";
  }

  if (!terms) {
    return "You must accept terms";
  }

  return null;
}

// Observer listener
emitter.subscribe("eventRegistered", (data) => {
  console.log("Observer: Event registered!", data);
  alert("Registration successful!");
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const date = document.getElementById("eventDate").value;
  const tickets = parseInt(document.getElementById("tickets").value);
  const terms = document.getElementById("terms").checked;

  const error = validate(date, tickets, terms);

  if (error) {
    errorEl.textContent = error;
    return;
  }

  errorEl.textContent = "";

  const result = await registerEvent({ date, tickets });

  // Trigger observer
  emitter.emit("eventRegistered", result);
});
const messages = Array.from({ length: 30 }, (_, i) => `This is day ${i+1}!`);
const calendar = document.getElementById("calendar");
messages.forEach((msg, i) => {
  const div = document.createElement("div");
  div.className = "day";
  div.textContent = i+1;
  div.onclick = () => openModal(i+1, msg);
  calendar.appendChild(div);
});
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");
function openModal(day, message) {
  document.getElementById("day-title").textContent = "Day " + day;
  document.getElementById("day-message").textContent = message;
  modal.classList.remove("hidden");
}
closeBtn.onclick = () => modal.classList.add("hidden");
modal.onclick = (e) => { if (e.target === modal) modal.classList.add("hidden"); };

// Wedding invitation interactions.
// Edit the event details in this file before publishing if anything changes.
const wedding = {
  title: "Muhammed Safdar & Jahana Shirin — Wedding Reception",
  // 20 December 2026, 10:30 AM India Standard Time (Nikah).
  start: "2026-12-20T10:30:00+05:30",
  // Celebration continues until 3:00 PM India Standard Time.
  end: "2026-12-20T15:00:00+05:30",
  venue: "Ayzen Convention Centre, Eranhikal, Kozhikode, Kerala, India"
};

const openButton = document.getElementById("openInvite");
const cover = document.getElementById("cover");
const invitation = document.getElementById("invitation");

openButton.addEventListener("click", () => {
  cover.classList.add("is-opening");
  window.setTimeout(() => {
    cover.style.display = "none";
    invitation.classList.add("visible");
    invitation.setAttribute("aria-hidden", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 650);
});

function updateCountdown() {
  const target = new Date(wedding.start).getTime();
  const now = Date.now();
  const distance = target - now;
  const values = distance <= 0
    ? [0, 0, 0, 0]
    : [
        Math.floor(distance / 86400000),
        Math.floor((distance % 86400000) / 3600000),
        Math.floor((distance % 3600000) / 60000),
        Math.floor((distance % 60000) / 1000)
      ];
  ["days", "hours", "minutes", "seconds"].forEach((id, i) => {
    document.getElementById(id).textContent = String(values[i]).padStart(2, "0");
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

function toCalendarDate(date) {
  return new Date(date).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
const calendarUrl = new URL("https://calendar.google.com/calendar/render");
calendarUrl.searchParams.set("action", "TEMPLATE");
calendarUrl.searchParams.set("text", wedding.title);
calendarUrl.searchParams.set("dates", `${toCalendarDate(wedding.start)}/${toCalendarDate(wedding.end)}`);
calendarUrl.searchParams.set("details", "We would be delighted to celebrate this special day with you.");
calendarUrl.searchParams.set("location", wedding.venue);
document.getElementById("calendarLink").href = calendarUrl.toString();

document.getElementById("backTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

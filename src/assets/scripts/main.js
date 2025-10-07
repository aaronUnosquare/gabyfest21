// Countdown Timer
function updateCountdown() {
  const eventDate = new Date("2025-10-11T19:00:00").getTime();
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance > 0) {
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days
      .toString()
      .padStart(2, "0");
    document.getElementById("hours").textContent = hours
      .toString()
      .padStart(2, "0");
    document.getElementById("minutes").textContent = minutes
      .toString()
      .padStart(2, "0");
    document.getElementById("seconds").textContent = seconds
      .toString()
      .padStart(2, "0");
  }
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Add to Calendar
function addToCalendar() {
  const event = {
    title: "Celebración de 21 Años - Gaby Fest",
    start: "20251011T190000",
    end: "20251011T230000",
    description: "Una noche especial para celebrar los 21 años de Gaby",
    location: "Despecho, Av. Paseo La Choca 102, Plaza Usuma, Villahermosa",
  };

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    event.title
  )}&dates=${event.start}/${event.end}&details=${encodeURIComponent(
    event.description
  )}&location=${encodeURIComponent(event.location)}`;

  window.open(googleCalendarUrl, "_blank");
}

const addToCalendarButton = document.getElementById("add-to-calendar");
addToCalendarButton.addEventListener("click", addToCalendar);

AOS.init();

const playerButton = document.getElementById("player-button");

playerButton.addEventListener("click", () => {
  const player = document.getElementById("player");
  const playIcon = document.querySelector("#play-icon");
  const stopIcon = document.querySelector("#stop-icon");

  playIcon.classList.toggle("hidden");
  stopIcon.classList.toggle("hidden");

  if (player.paused) {
    player.play();
    return;
  }

  player.pause();
});

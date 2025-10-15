// JavaScript for countdown timer and calendar generation

document.addEventListener('DOMContentLoaded', function () {
  /*
   * Countdown Timer
   * Calculates the remaining time until 29 November 2025 and updates
   * the display every second. When the countdown reaches zero it
   * displays a celebratory message.
   */
  const countdownEl = document.getElementById('countdown');
  // Set target time for midnight at the beginning of the day (local time)
  const targetDate = new Date('2025-11-29T00:00:00');

  function updateCountdown() {
    const now = new Date();
    let diff = targetDate - now;
    if (diff <= 0) {
      countdownEl.textContent = '¡Hoy es el gran día!';
      return;
    }
    const dayMs = 1000 * 60 * 60 * 24;
    const hourMs = 1000 * 60 * 60;
    const minuteMs = 1000 * 60;
    const secondMs = 1000;
    const days = Math.floor(diff / dayMs);
    diff -= days * dayMs;
    const hours = Math.floor(diff / hourMs);
    diff -= hours * hourMs;
    const minutes = Math.floor(diff / minuteMs);
    diff -= minutes * minuteMs;
    const seconds = Math.floor(diff / secondMs);
    // Format with leading zeros for hours, minutes and seconds
    const pad = (n) => (n < 10 ? '0' + n : n);
    countdownEl.textContent = `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
  }
  // Initial call and interval
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /*
   * Calendar Generator
   * Builds an HTML calendar for November 2025, highlighting the 29th.
   * The calendar starts on Monday to reflect Spanish conventions.
   */
  const calendarContainer = document.getElementById('calendar');
  const month = 10; // November (0‑based index)
  const year = 2025;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1);
  // JavaScript's getDay(): Sunday = 0, Monday = 1, ... Saturday = 6
  // Convert to Monday‑first index: Monday = 0, Sunday = 6
  let startDay = firstDay.getDay();
  startDay = startDay === 0 ? 6 : startDay - 1;
  const dayNames = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  // Build table structure
  let html = '<table><thead><tr>';
  dayNames.forEach(function (name) {
    html += `<th>${name}</th>`;
  });
  html += '</tr></thead><tbody><tr>';
  // Empty cells before the first day
  for (let i = 0; i < startDay; i++) {
    html += '<td class="empty"></td>';
  }
  // Populate days
  for (let day = 1; day <= daysInMonth; day++) {
    const currentDayIndex = (startDay + day - 1) % 7;
    const classes = [];
    if (day === 29) classes.push('highlight');
    html += `<td class="${classes.join(' ')}">${day}</td>`;
    // Start a new row on Sundays (when index = 6)
    if (currentDayIndex === 6 && day !== daysInMonth) {
      html += '</tr><tr>';
    }
  }
  // Fill in trailing empty cells
  const endDayIndex = (startDay + daysInMonth - 1) % 7;
  for (let i = endDayIndex + 1; i <= 6; i++) {
    html += '<td class="empty"></td>';
  }
  html += '</tr></tbody></table>';
  calendarContainer.innerHTML = html;
});
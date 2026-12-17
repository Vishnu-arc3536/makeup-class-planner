// Each booking is [lesson, teacher, class, ISO date, period].
function conflict(rows, booking) {
  const key = text => text.trim().toLowerCase().replace(/\s+/g, ' ');
  return rows.some(row => row[3] === booking[3] && row[4] === booking[4] &&
    (key(row[1]) === key(booking[1]) || key(row[2]) === key(booking[2])));
}

function alternatives(rows, booking) {
  const free = [];
  for (let period = 1; period <= 12; period++) {
    if (!conflict(rows, [...booking.slice(0, 4), period])) free.push(period);
  }
  return free;
}
if (typeof module !== 'undefined') module.exports = { conflict, alternatives };

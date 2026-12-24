const DAY = 24 * 60 * 60 * 1000;

// 2028-03-10 (used in URLs, the confirmation and admin)
const toIso = (date) => date.toISOString().slice(0, 10);

// 2028-03-10 -> 10/03/2028 (used in the home page date fields)
const toUkDate = (iso) => iso.split('-').reverse().join('/');

// A random stay 1 to 4 years ahead, so it is unlikely to clash with other testers.
function futureStay(nights) {
  const daysAhead = 365 + Math.floor(Math.random() * 1000);
  const start = Date.now() + daysAhead * DAY;
  return { checkIn: toIso(new Date(start)), checkOut: toIso(new Date(start + nights * DAY)) };
}

// Fictitious guest. The timestamp makes the last name unique for each run.
function uniqueGuest() {
  const id = Date.now();
  return {
    firstName: 'Testa',
    lastName: `Auto${id}`,
    email: `guest.${id}@example.com`,
    phone: '01234567890',
  };
}

module.exports = { futureStay, uniqueGuest, toUkDate };

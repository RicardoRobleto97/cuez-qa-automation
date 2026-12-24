const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { RoomPage } = require('../pages/RoomPage');
const { AdminPage } = require('../pages/AdminPage');
const { futureStay, uniqueGuest } = require('../utils/testData');

const NIGHTS = 2;
const FEES = 25 + 15; // cleaning + service

test('a guest booking is confirmed and appears in admin', async ({ page }) => {
  const stay = futureStay(NIGHTS);
  const guest = uniqueGuest();
  const home = new HomePage(page);
  const room = new RoomPage(page);
  const admin = new AdminPage(page);
  let roomId;

  await test.step('Search for a stay and open an available room', async () => {
    await home.open();
    await home.searchStay(stay);
    roomId = await home.openFirstAvailableRoom(stay);
  });

  await test.step('The price matches the number of nights plus fees', async () => {
    await expect(room.nightsLine).toContainText(`x ${NIGHTS} nights`);
    const expectedTotal = (await room.pricePerNight()) * NIGHTS + FEES;
    await expect(room.total).toContainText(`£${expectedTotal}`);
  });

  await test.step('Reserve and see the confirmation with the right dates', async () => {
    await room.reserve(guest);
    await expect(room.confirmation).toBeVisible();
    await expect(page.getByText(`${stay.checkIn} - ${stay.checkOut}`)).toBeVisible();
  });

  await test.step('The hotel sees the same booking in admin', async () => {
    await admin.login();
    await admin.openRoom(roomId);
    const row = admin.bookingRow(guest.lastName, stay.checkIn);
    await expect(row).toBeVisible();
    await expect(row).toContainText(guest.firstName);
    await expect(row).toContainText(stay.checkOut);
  });
});

// Known defect: Finding 3 in Part 2B of the written answers.
test('check-out before check-in never shows a negative price', async ({ page }) => {
  const { checkIn, checkOut } = futureStay(5);
  const room = new RoomPage(page);

  await room.open(1, { checkIn: checkOut, checkOut: checkIn }); // dates swapped on purpose
  await expect(page.getByRole('heading', { name: 'Book This Room' })).toBeVisible();
  await expect(room.priceSummary).toBeVisible();

  // Marked here, not at the top: if the site is down, the checks above fail
  // for real instead of being counted as the expected failure.
  test.fail(true, 'Finding 3: reversed dates give negative nights and a negative total');
  await expect(room.total).not.toContainText('-', { timeout: 5_000 });
});

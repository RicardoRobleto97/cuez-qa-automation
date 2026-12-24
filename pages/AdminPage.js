const { expect } = require('@playwright/test');

class AdminPage {
  constructor(page) {
    this.page = page;
  }

  // Public demo credentials, given in the assessment brief.
  async login(username = 'admin', password = 'password') {
    await this.page.goto('/admin');
    await this.page.getByPlaceholder('Enter username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
    await expect(this.page.getByRole('heading', { name: 'Login' })).toBeHidden();
  }

  async openRoom(roomId) {
    await this.page.goto(`/admin/room/${roomId}`);
  }

  // The bookings list is made of divs, not a table. The innermost div that holds
  // both the unique last name and the check-in date is the row of our booking.
  bookingRow(lastName, checkIn) {
    return this.page
      .locator('div')
      .filter({ has: this.page.getByText(lastName, { exact: true }) })
      .filter({ has: this.page.getByText(checkIn, { exact: true }) })
      .last();
  }
}

module.exports = { AdminPage };

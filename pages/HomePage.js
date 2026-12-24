const { toUkDate } = require('../utils/testData');

class HomePage {
  constructor(page) {
    this.page = page;
    // The date inputs have no accessible name, so find them next to their visible label.
    this.checkIn = page.getByText('Check In', { exact: true }).locator('..').getByRole('textbox');
    this.checkOut = page.getByText('Check Out', { exact: true }).locator('..').getByRole('textbox');
    this.searchButton = page.getByRole('button', { name: 'Check Availability' });
  }

  async open() {
    await this.page.goto('/');
  }

  async searchStay({ checkIn, checkOut }) {
    await this.checkIn.fill(toUkDate(checkIn));
    await this.checkIn.press('Escape'); // closes the date picker
    await this.checkOut.fill(toUkDate(checkOut));
    await this.checkOut.press('Escape');
    await this.searchButton.click();
  }

  // Opens the first room offered for exactly these dates and returns its id.
  async openFirstAvailableRoom({ checkIn, checkOut }) {
    await this.page.locator(`a[href*="checkin=${checkIn}&checkout=${checkOut}"]`).first().click();
    await this.page.waitForURL(/\/reservation\/\d+/);
    return this.page.url().match(/\/reservation\/(\d+)/)[1];
  }
}

module.exports = { HomePage };

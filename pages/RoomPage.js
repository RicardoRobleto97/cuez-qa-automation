class RoomPage {
  constructor(page) {
    this.page = page;
    this.priceSummary = page.getByRole('heading', { name: 'Price Summary' });
    this.nightsLine = page.getByText(/^£\d+ x -?\d+ nights$/);
    this.total = page.getByText('Total', { exact: true }).locator('..');
    this.reserveButton = page.getByRole('button', { name: 'Reserve Now' });
    this.confirmation = page.getByText('Booking Confirmed');
  }

  async open(roomId, { checkIn, checkOut }) {
    await this.page.goto(`/reservation/${roomId}?checkin=${checkIn}&checkout=${checkOut}`);
  }

  async pricePerNight() {
    const text = await this.nightsLine.innerText();
    return Number(text.match(/£(\d+)/)[1]);
  }

  async reserve(guest) {
    await this.reserveButton.click(); // opens the guest form
    await this.page.getByPlaceholder('Firstname').fill(guest.firstName);
    await this.page.getByPlaceholder('Lastname').fill(guest.lastName);
    await this.page.getByPlaceholder('Email').fill(guest.email);
    await this.page.getByPlaceholder('Phone').fill(guest.phone);
    await this.reserveButton.click(); // sends the booking
  }
}

module.exports = { RoomPage };

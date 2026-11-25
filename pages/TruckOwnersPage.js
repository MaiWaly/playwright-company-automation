const { BasePage } = require('./BasePage');
const { TruckOwnerModal } = require('./components/TruckOwnerModal');

class TruckOwnersPage extends BasePage {
  constructor(page) {
    super(page);
    this.modal = new TruckOwnerModal(page);
    this.addButton = page.getByRole('button', { name: /إضافة صاحب عرب/ });
    this.lastPageButton = page.getByRole('button', { name: 'Last page' });
  }

  async open() {
    await this.goto('/home/truck-owners');
  }

  async openAddModal() {
    await this.addButton.click();
  }

  async addTruckOwner(data) {
    await this.openAddModal();
    await this.modal.fill(data);
    await this.modal.save();
  }

  async goToLastPage() {
    if (await this.lastPageButton.isEnabled()) {
      await this.lastPageButton.click();
    }
  }

  ownerRow(name) {
    return this.page.getByRole('cell', { name });
  }
}

module.exports = { TruckOwnersPage };
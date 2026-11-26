const { BasePage } = require('./BasePage');
const { CardModal } = require('./components/CardModal');

class CardsPage extends BasePage {
  constructor(page) {
    super(page);
    this.modal = new CardModal(page);
    this.addButton = page.getByRole('button', { name: /كارت جديد/ });
    this.lastPageButton = page.getByRole('button', { name: 'Last page' });
  }

  async open() {
    await this.goto('/home/cards');
  }

  async openAddModal() {
    await this.addButton.click();
  }

  async addCard(data) {
    await this.openAddModal();
    await this.modal.fill(data);
    await this.modal.save();
  }

  async goToLastPage() {
    if (await this.lastPageButton.isEnabled()) {
      await this.lastPageButton.click();
    }
  }

  cardRow(permitNumber) {
    return this.page.getByRole('cell', { name: String(permitNumber), exact: true });
  }
}

module.exports = { CardsPage };
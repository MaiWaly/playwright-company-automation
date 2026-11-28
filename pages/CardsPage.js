const { BasePage } = require('./BasePage');
const { CardModal } = require('./components/CardModal');

class CardsPage extends BasePage {
  constructor(page) {
    super(page);
    this.modal = new CardModal(page);
    this.addButton = page.getByRole('button', { name: /كارت جديد/ });
    this.lastPageButton = page.getByRole('button', { name: 'Last page' });
        this.permitFilter = page.locator('#permitNumber');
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
    // بنفلتر الجدول برقم الإذن بدل ما نعتمد على ترتيب الصفحات
  async filterByPermit(permitNumber) {
    await this.permitFilter.fill(String(permitNumber));
    await this.permitFilter.press('Enter');
  }

  cardRow(permitNumber) {
    return this.page.getByRole('cell', { name: String(permitNumber), exact: true });
  }
}

module.exports = { CardsPage };
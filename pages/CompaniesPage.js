const { BasePage } = require('./BasePage');
const { CompanyModal } = require('./components/CompanyModal');
const { PricingModal } = require('./components/PricingModal');
class CompaniesPage extends BasePage {
  constructor(page) {
    super(page);
    this.modal = new CompanyModal(page);
    this.pricingModal = new PricingModal(page);
    this.addButton = page.getByRole('button', { name: /شركة جديدة/ });
    this.lastPageButton = page.getByRole('button', { name: 'Last page' });
  }

  async open() {
    await this.goto('/home/companies');
  }

  async openAddModal() {
    await this.addButton.click();
  }

  async addCompany(data) {
    await this.openAddModal();
    await this.modal.fill(data);
    await this.modal.save();
  }

  companyRow(name) {
    return this.page.getByRole('cell', { name });
  }

    pricingButton(companyName) {
    return this.page
      .getByRole('row')
      .filter({ hasText: companyName })
      .getByRole('button', { name: '💵' });
  }

  async addPricing(companyName, data) {
    await this.pricingButton(companyName).click();
    await this.pricingModal.fill(data);
    await this.pricingModal.save();
  }
  async goToLastPage() {
    if (await this.lastPageButton.isEnabled()) {
      await this.lastPageButton.click();
    }
  }

  tableRow(name) {
    return this.page.getByRole('row').filter({ hasText: name });
  }

  async openEditModal(name) {
    await this.tableRow(name).getByRole('button', { name: '✏️' }).click();
  }
}

module.exports = { CompaniesPage };
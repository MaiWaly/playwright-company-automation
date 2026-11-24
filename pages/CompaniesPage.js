const { BasePage } = require('./BasePage');
const { CompanyModal } = require('./components/CompanyModal');

class CompaniesPage extends BasePage {
  constructor(page) {
    super(page);
    this.modal = new CompanyModal(page);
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

  async goToLastPage() {
    await this.lastPageButton.click();
  }
}

module.exports = { CompaniesPage };
class CompanyModal {
  constructor(page) {
    this.page = page;
    this.title = page.getByText('إضافة شركة جديدة');
    this.nameInput = page.getByPlaceholder('أدخل اسم الشركة');
    this.notesInput = page.getByPlaceholder(/أضف أي ملاحظات/);
    this.saveButton = page.getByRole('button', { name: 'حفظ' });
    this.cancelButton = page.getByRole('button', { name: 'إلغاء' });
    this.vatToggle = page
  .locator('.toggle-card', { hasText: 'يتم حساب' })
  .locator('.toggle-slider');

this.similarOfficeToggle = page
  .locator('.toggle-card', { hasText: 'مكتب مماثل' })
  .locator('.toggle-slider');

  }

  async fill({ name, notes, hasVat, isSimilarOffice }) {
    if (name) await this.nameInput.fill(name);
    if (notes) await this.notesInput.fill(notes);
    if (hasVat) await this.vatToggle.click();
    if (isSimilarOffice) await this.similarOfficeToggle.click();
  }

  async save() {
    await this.saveButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}

module.exports = { CompanyModal };
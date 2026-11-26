class PricingModal {
  constructor(page) {
    this.page = page;
    this.modal = page.getByRole('dialog');

    this.companyPriceInput = this.modal.getByRole('spinbutton', { name: 'سعر الطن (الشركة)' });
    this.startDateInput = this.modal.getByRole('textbox', { name: 'تاريخ البداية' });
    this.ownerPriceInput = this.modal.getByRole('spinbutton', { name: 'سعر الطن (لصاحب العربية)' });
    this.ownerDiscountInput = this.modal.locator('#ownerDiscountAmount');
    this.officePriceInput = this.modal.getByRole('spinbutton', { name: 'سعر الطن (لصاحب مكتب)' });
    this.officeDiscountInput = this.modal.locator('#clientDiscountAmount');

    this.saveButton = this.modal.getByRole('button', { name: 'حفظ' });
    this.cancelButton = this.modal.getByRole('button', { name: 'إلغاء' });
  }

  async fill({
    companyPrice,
    startDate,
    ownerPrice,
    ownerDiscount,
    officePrice,
    officeDiscount,
  }) {
    if (companyPrice !== undefined) await this.companyPriceInput.fill(String(companyPrice));
    if (startDate !== undefined) await this.startDateInput.fill(startDate);
    if (ownerPrice !== undefined) await this.ownerPriceInput.fill(String(ownerPrice));
    if (ownerDiscount !== undefined) await this.ownerDiscountInput.fill(String(ownerDiscount));
    if (officePrice !== undefined) await this.officePriceInput.fill(String(officePrice));
    if (officeDiscount !== undefined) await this.officeDiscountInput.fill(String(officeDiscount));
  }

  async save() {
    await this.saveButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}

module.exports = { PricingModal };
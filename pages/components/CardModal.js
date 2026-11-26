class CardModal {
  constructor(page) {
    this.page = page;
    this.modal = page.getByRole('dialog');
    this.title = this.modal.getByText('إضافة كارته جديدة');

    this.permitNumberInput = this.modal.getByRole('textbox', { name: 'رقم الإذن' });
    this.loadDateInput = this.modal.getByRole('textbox', { name: 'تاريخ التحميل' });
    this.unloadDateInput = this.modal.getByRole('textbox', { name: 'تاريخ التفريغ' });
    this.companySelect = this.modal.locator('ng-select').filter({ hasText: 'كل الشركات' });
    this.ownerSelect = this.modal.locator('ng-select').filter({ hasText: 'اختر صاحب العربية' });
    this.driverNameInput = this.modal.getByRole('textbox', { name: 'اسم السائق' });
    this.weightInput = this.modal.getByRole('spinbutton', { name: 'الوزن (طن)' });
    this.discountInput = this.modal.getByRole('spinbutton', { name: 'الخصم' });
    this.paidAmountInput = this.modal.getByRole('spinbutton', { name: 'المبلغ المصروف الآن' });
    this.notesInput = this.modal.getByRole('textbox', { name: 'ملاحظات' });
    this.percentToggle = this.modal
      .locator('.toggle-card', { hasText: 'نسبة مئوية' })
      .locator('.toggle-slider');

    this.saveButton = this.modal.getByRole('button', { name: 'حفظ' });
    this.cancelButton = this.modal.getByRole('button', { name: 'إلغاء' });
  }

  // ng-select: نكتب الاسم في البحث ثم نختار الـ option بالاسم بالظبط
  async selectOption(select, name) {
    await select.getByRole('textbox').fill(name);
    await this.page.getByRole('option', { name, exact: true }).click();
  }

  async selectCompany(name) {
    await this.selectOption(this.companySelect, name);
  }

  async selectOwner(name) {
    await this.selectOption(this.ownerSelect, name);
  }

  async fill({
    permitNumber,
    loadDate,
    unloadDate,
    company,
    owner,
    driverName,
    weight,
    discount,
    isPercentDiscount,
    paidAmount,
    notes,
  }) {
    if (permitNumber !== undefined) await this.permitNumberInput.fill(String(permitNumber));
    if (loadDate !== undefined) await this.loadDateInput.fill(loadDate);
    if (unloadDate !== undefined) await this.unloadDateInput.fill(unloadDate);
    if (company !== undefined) await this.selectCompany(company);
    if (owner !== undefined) await this.selectOwner(owner);
    if (driverName !== undefined) await this.driverNameInput.fill(driverName);
    if (weight !== undefined) await this.weightInput.fill(String(weight));
    if (isPercentDiscount) await this.percentToggle.click();
    if (discount !== undefined) await this.discountInput.fill(String(discount));
    if (paidAmount !== undefined) await this.paidAmountInput.fill(String(paidAmount));
    if (notes !== undefined) await this.notesInput.fill(notes);
  }

  async save() {
    await this.saveButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}

module.exports = { CardModal };
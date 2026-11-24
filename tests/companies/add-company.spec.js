const { test, expect } = require('../../fixtures');
const { validCompany, companyWithVat, similarOffice } = require('../../test-data/companies');
const { uniqueName } = require('../../utils/helpers');

test.describe('إضافة شركة جديدة', () => {

  test('TC01: إضافة شركة بنجاح', async ({ companiesPage }) => {
    const company = validCompany();

    await companiesPage.addCompany(company);

    await expect(companiesPage.modal.title).toBeHidden();
    await companiesPage.goToLastPage();
    await expect(companiesPage.companyRow(company.name)).toBeVisible();
  });

  test('TC02: لا يتم الحفظ بدون اسم الشركة', async ({ companiesPage }) => {
    await companiesPage.openAddModal();
    await companiesPage.modal.save();

    await expect(companiesPage.modal.title).toBeVisible();
    await expect(companiesPage.modal.nameInput).toHaveValue('');
  });

  test('TC03: إضافة شركة مع ضريبة القيمة المضافة', async ({ companiesPage }) => {
    const company = companyWithVat();

    await companiesPage.addCompany(company);

    await expect(companiesPage.modal.title).toBeHidden();
    await companiesPage.goToLastPage();
    await expect(companiesPage.companyRow(company.name)).toBeVisible();
  });

  test('TC04: إضافة مكتب مماثل', async ({ companiesPage }) => {
    const company = similarOffice();

    await companiesPage.addCompany(company);

    await expect(companiesPage.modal.title).toBeHidden();
    await companiesPage.goToLastPage();
    await expect(companiesPage.companyRow(company.name)).toBeVisible();
  });

  test('TC05: زرار إلغاء يقفل المودال بدون حفظ', async ({ companiesPage }) => {
    const name = uniqueName('شركة ملغية');

    await companiesPage.openAddModal();
    await companiesPage.modal.fill({ name });
    await companiesPage.modal.cancel();

    await expect(companiesPage.modal.title).toBeHidden();
    await companiesPage.goToLastPage();
    await expect(companiesPage.companyRow(name)).toHaveCount(0);
  });

});
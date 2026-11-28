const { test, expect } = require('../../fixtures');
const { validCompany } = require('../../test-data/companies');
const { uniqueName } = require('../../utils/helpers');
const { attachTestData } = require('../../utils/report');

test.describe('تعديل شركة', () => {

  test('TC06: تعديل اسم وملاحظات شركة بنجاح', async ({ companiesPage }, testInfo) => {
    const company = validCompany();
    const newName = uniqueName('شركة معدلة');
    await attachTestData(testInfo, { company, newName });

    await companiesPage.addCompany(company);
    await expect(companiesPage.modal.nameInput).toBeHidden();
    await companiesPage.goToLastPage();
    await expect(companiesPage.companyRow(company.name)).toBeVisible();

    await companiesPage.openEditModal(company.name);
    await companiesPage.modal.nameInput.fill(newName);
    await companiesPage.modal.notesInput.fill('تم التعديل بواسطة الأتمتة');
    await companiesPage.modal.save();

    await expect(companiesPage.modal.nameInput).toBeHidden();
    await companiesPage.goToLastPage();
    await expect(companiesPage.companyRow(newName)).toBeVisible();
    await expect(companiesPage.companyRow(company.name)).toHaveCount(0);
  });

  test('TC07: إلغاء التعديل لا يغيّر اسم الشركة', async ({ companiesPage }, testInfo) => {
    const company = validCompany();
    const newName = uniqueName('شركة ملغية التعديل');
    await attachTestData(testInfo, { company, newName });

    await companiesPage.addCompany(company);
    await expect(companiesPage.modal.nameInput).toBeHidden();
    await companiesPage.goToLastPage();

    await companiesPage.openEditModal(company.name);
    await companiesPage.modal.nameInput.fill(newName);
    await companiesPage.modal.cancel();

    await expect(companiesPage.modal.nameInput).toBeHidden();
    await expect(companiesPage.companyRow(company.name)).toBeVisible();
    await expect(companiesPage.companyRow(newName)).toHaveCount(0);
  });

});
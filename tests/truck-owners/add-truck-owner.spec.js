const { test, expect } = require('../../fixtures');
const { validTruckOwner, similarOfficeOwner } = require('../../test-data/truckOwners');
const { uniqueName, uniquePhone } = require('../../utils/helpers');
const { attachTestData } = require('../../utils/report');

test.describe('إضافة صاحب عربية جديد', () => {

  test('TO01: إضافة صاحب عربية بنجاح', async ({ truckOwnersPage }, testInfo) => {
    const owner = validTruckOwner();
    await attachTestData(testInfo, owner);

    await truckOwnersPage.addTruckOwner(owner);

    await expect(truckOwnersPage.modal.title).toBeHidden();
    await truckOwnersPage.filterByName(owner.name);
    await expect(truckOwnersPage.ownerRow(owner.name)).toBeVisible();
  });

  test('TO02: لا يتم الحفظ بدون اسم', async ({ truckOwnersPage }, testInfo) => {
    const phone = uniquePhone();
    await attachTestData(testInfo, { phone });

    await truckOwnersPage.openAddModal();
    await truckOwnersPage.modal.fill({ phone });
    await truckOwnersPage.modal.save();

    await expect(truckOwnersPage.modal.title).toBeVisible();
    await expect(truckOwnersPage.modal.nameInput).toHaveValue('');
  });

  test('TO03: لا يتم الحفظ بدون رقم تليفون', async ({ truckOwnersPage }, testInfo) => {
    const name = uniqueName('سواق بدون تليفون');
    await attachTestData(testInfo, { name });

    await truckOwnersPage.openAddModal();
    await truckOwnersPage.modal.fill({ name });
    await truckOwnersPage.modal.save();

    await expect(truckOwnersPage.modal.phoneRequiredError).toBeVisible();
    await expect(truckOwnersPage.modal.title).toBeVisible();
  });

  test('TO04: إضافة صاحب عربية عميل مكتب مماثل', async ({ truckOwnersPage }, testInfo) => {
    const owner = similarOfficeOwner();
    await attachTestData(testInfo, owner);

    await truckOwnersPage.addTruckOwner(owner);

    await expect(truckOwnersPage.modal.title).toBeHidden();
    await truckOwnersPage.filterByName(owner.name);
    await expect(truckOwnersPage.ownerRow(owner.name)).toBeVisible();
  });

  test('TO05: زرار إلغاء يقفل المودال بدون حفظ', async ({ truckOwnersPage }, testInfo) => {
    const name = uniqueName('سواق ملغي');
    const phone = uniquePhone();
    await attachTestData(testInfo, { name, phone });

    await truckOwnersPage.openAddModal();
    await truckOwnersPage.modal.fill({ name, phone });
    await truckOwnersPage.modal.cancel();
    await expect(truckOwnersPage.modal.title).toBeHidden();

    // reload ثم فلتر بالاسم: الصاحب ما اتحفظش
    await truckOwnersPage.open();
    await truckOwnersPage.page.waitForLoadState('networkidle');
    await truckOwnersPage.filterByName(name);
    await truckOwnersPage.page.waitForLoadState('networkidle');
    await expect(truckOwnersPage.ownerRow(name)).toHaveCount(0);
  });

  test('TO06: رقم تليفون غير صحيح لا يتم قبوله', async ({ truckOwnersPage }, testInfo) => {
    const data = { name: uniqueName('سواق تليفون غلط'), phone: '12222222' };
    await attachTestData(testInfo, data);

    await truckOwnersPage.openAddModal();
    await truckOwnersPage.modal.fill(data);
    await truckOwnersPage.modal.save();

    await expect(truckOwnersPage.modal.phoneFormatError).toBeVisible();
    await expect(truckOwnersPage.modal.title).toBeVisible();
  });

});
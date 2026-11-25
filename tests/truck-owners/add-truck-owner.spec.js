const { test, expect } = require('../../fixtures');
const { validTruckOwner, similarOfficeOwner } = require('../../test-data/truckOwners');
const { uniqueName, uniquePhone } = require('../../utils/helpers');

test.describe('إضافة صاحب عربية جديد', () => {

  test('TO01: إضافة صاحب عربية بنجاح', async ({ truckOwnersPage }) => {
    const owner = validTruckOwner();

    await truckOwnersPage.addTruckOwner(owner);

    await expect(truckOwnersPage.modal.title).toBeHidden();
    await truckOwnersPage.goToLastPage();
    await expect(truckOwnersPage.ownerRow(owner.name)).toBeVisible();
  });

  test('TO02: لا يتم الحفظ بدون اسم', async ({ truckOwnersPage }) => {
    await truckOwnersPage.openAddModal();
    await truckOwnersPage.modal.fill({ phone: uniquePhone() });
    await truckOwnersPage.modal.save();

    await expect(truckOwnersPage.modal.title).toBeVisible();
    await expect(truckOwnersPage.modal.nameInput).toHaveValue('');
  });

  test('TO03: لا يتم الحفظ بدون رقم تليفون', async ({ truckOwnersPage }) => {
    await truckOwnersPage.openAddModal();
    await truckOwnersPage.modal.fill({ name: uniqueName('سواق بدون تليفون') });
    await truckOwnersPage.modal.save();

    await expect(truckOwnersPage.modal.phoneRequiredError).toBeVisible();
    await expect(truckOwnersPage.modal.title).toBeVisible();
  });

  test('TO04: إضافة صاحب عربية عميل مكتب مماثل', async ({ truckOwnersPage }) => {
    const owner = similarOfficeOwner();

    await truckOwnersPage.addTruckOwner(owner);

    await expect(truckOwnersPage.modal.title).toBeHidden();
    await truckOwnersPage.goToLastPage();
    await expect(truckOwnersPage.ownerRow(owner.name)).toBeVisible();
  });

  test('TO05: زرار إلغاء يقفل المودال بدون حفظ', async ({ truckOwnersPage }) => {
    const name = uniqueName('سواق ملغي');

    await truckOwnersPage.openAddModal();
    await truckOwnersPage.modal.fill({ name, phone: uniquePhone() });
    await truckOwnersPage.modal.cancel();

    await expect(truckOwnersPage.modal.title).toBeHidden();
    await truckOwnersPage.goToLastPage();
    await expect(truckOwnersPage.ownerRow(name)).toHaveCount(0);
  });

  test('TO06: رقم تليفون غير صحيح لا يتم قبوله', async ({ truckOwnersPage }) => {
    await truckOwnersPage.openAddModal();
    await truckOwnersPage.modal.fill({
      name: uniqueName('سواق تليفون غلط'),
      phone: '12222222',
    });
    await truckOwnersPage.modal.save();

    await expect(truckOwnersPage.modal.phoneFormatError).toBeVisible();
    await expect(truckOwnersPage.modal.title).toBeVisible();
  });

});
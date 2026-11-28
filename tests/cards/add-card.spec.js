const { test, expect } = require('../../fixtures');
const { validCard } = require('../../test-data/cards');

test.describe('Add Card', () => {
  test('CD01: add card with valid data', async ({ cardPrereqs, cardsPage }) => {
    const data = validCard(cardPrereqs);

    await cardsPage.addCard(data);

    await expect(cardsPage.modal.modal).toBeHidden();
    await cardsPage.goToLastPage();
    await expect(cardsPage.cardRow(data.permitNumber)).toBeVisible();
  });
    test('CD02: saving is blocked when required fields are empty', async ({ cardsPage }) => {
    await cardsPage.openAddModal();
    await cardsPage.modal.save();

    await expect(cardsPage.modal.modal).toBeVisible();
    await expect(cardsPage.modal.errorToast).toBeVisible();
    await expect(cardsPage.modal.requiredErrors).toHaveCount(6);
  });
  test('CD03: card value for a regular owner = weight x owner price after % discount', async ({ cardPrereqs, cardsPage }) => {
    const { company, owner, pricing } = cardPrereqs;
    const weight = 10;

    await cardsPage.openAddModal();
    await cardsPage.modal.fill({ company, owner, weight });

    // صاحب عربية عادي => سعر وخصم "صاحب العربية" من تسعير الشركة
    // (الخصم نسبة مئوية لأن checkbox التسعير متعلّم افتراضياً)
    const expected = weight * pricing.ownerPrice * (1 - pricing.ownerDiscount / 100);

    await expect.poll(() => cardsPage.modal.getCardValue()).toBeCloseTo(expected, 2);
  });
    test('CD04: switching the discount type recalculates the card value', async ({ cardPrereqs, cardsPage }) => {
    const { company, owner, pricing } = cardPrereqs;
    const weight = 10;
    const price = pricing.ownerPrice;
    const discount = pricing.ownerDiscount;

    // ON: الخصم نسبة مئوية | OFF: الخصم مبلغ ثابت بالجنيه للطن
    const percentValue = weight * price * (1 - discount / 100);
    const fixedValue = weight * (price - discount);

    await cardsPage.openAddModal();
    await cardsPage.modal.fill({ company, owner, weight });

    // الحالة الابتدائية = حالة التسعير (نسبة مئوية)
    await expect.poll(() => cardsPage.modal.getCardValue()).toBeCloseTo(percentValue, 2);

    // OFF: نفس الرقم بقى جنيه، ورقم الخصم يفضل زي ما هو
    await cardsPage.modal.percentToggle.click();
    await expect.poll(() => cardsPage.modal.getCardValue()).toBeCloseTo(fixedValue, 2);
    await expect.poll(() => cardsPage.modal.getDiscount()).toBe(discount);

    // ON تاني: القيمة ترجع
    await cardsPage.modal.percentToggle.click();
    await expect.poll(() => cardsPage.modal.getCardValue()).toBeCloseTo(percentValue, 2);
    await expect.poll(() => cardsPage.modal.getDiscount()).toBe(discount);
  });
    test('CD05: cancel closes the modal without saving and resets the form', async ({ cardPrereqs, cardsPage }) => {
    const { company, owner } = cardPrereqs;
    const modal = cardsPage.modal;
    const data = validCard({ company, owner });

    // نملى الفورم ونلغي: المودال يتقفل على طول
    await cardsPage.openAddModal();
    await modal.fill(data);
    await modal.cancel();
    await expect(modal.modal).toBeHidden();

    // نفتحه تاني من غير reload: الفورم لازم يكون فاضي
    await cardsPage.openAddModal();
    await expect(modal.permitNumberInput).toHaveValue('');
    await expect(modal.driverNameInput).toHaveValue('');
    await expect(modal.notesInput).toHaveValue('');
    await expect(modal.paidAmountInput).toHaveValue('');
    await expect(modal.companySelect).toBeVisible();
    await expect(modal.ownerSelect).toBeVisible();
    await modal.cancel();
    await expect(modal.modal).toBeHidden();

    // الكارتة ما اتحفظتش: نعمل reload ونتأكد إنها مش في الجدول
    await cardsPage.open();
    await cardsPage.page.waitForLoadState('networkidle');
    await cardsPage.goToLastPage();
    await expect(cardsPage.cardRow(data.permitNumber)).toHaveCount(0);
  });
  })




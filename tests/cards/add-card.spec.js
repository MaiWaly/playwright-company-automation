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
});




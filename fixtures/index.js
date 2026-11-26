const base = require('@playwright/test');
const { CompaniesPage } = require('../pages/CompaniesPage');
const { TruckOwnersPage } = require('../pages/TruckOwnersPage');
const { CardsPage } = require('../pages/CardsPage');
const { validPricing } = require('../test-data/pricing');
const { uniqueName, uniquePhone } = require('../utils/helpers');

exports.test = base.test.extend({
  companiesPage: async ({ page }, use) => {
    const companiesPage = new CompaniesPage(page);
    await companiesPage.open();
    await use(companiesPage);
  },

  truckOwnersPage: async ({ page }, use) => {
    const truckOwnersPage = new TruckOwnersPage(page);
    await truckOwnersPage.open();
    await use(truckOwnersPage);
  },

  cardsPage: async ({ page }, use) => {
    const cardsPage = new CardsPage(page);
    await cardsPage.open();
    await use(cardsPage);
  },

  // بتتنفذ مرة واحدة لكل worker: بتنشئ شركة وصاحب عربية بأسماء فريدة
   cardPrereqs: [
    async ({ browser }, use) => {
      const context = await browser.newContext({
        storageState: '.auth/user.json',
        baseURL: process.env.BASE_URL,
      });
      const page = await context.newPage();

      const company = uniqueName('شركة كارت');
      const pricing = validPricing();
      const companiesPage = new CompaniesPage(page);
      await companiesPage.open();
      await companiesPage.addCompany({ name: company });
      await companiesPage.goToLastPage();
      await base.expect(companiesPage.companyRow(company)).toBeVisible();
      await companiesPage.addPricing(company, pricing);
      await base.expect(companiesPage.pricingModal.modal).toBeHidden();

      const owner = uniqueName('صاحب كارت');
      const truckOwnersPage = new TruckOwnersPage(page);
      await truckOwnersPage.open();
      await truckOwnersPage.addTruckOwner({ name: owner, phone: uniquePhone() });
      await truckOwnersPage.goToLastPage();
      await base.expect(truckOwnersPage.ownerRow(owner)).toBeVisible();

      await context.close();
      await use({ company, owner, pricing });
    },
    { scope: 'worker', timeout: 60000 },
  ],
});

exports.expect = base.expect;
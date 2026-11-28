const base = require('@playwright/test');
const { CompaniesPage } = require('../pages/CompaniesPage');
const { TruckOwnersPage } = require('../pages/TruckOwnersPage');
const { CardsPage } = require('../pages/CardsPage');
const { validPricing } = require('../test-data/pricing');
const { uniqueName, uniquePhone } = require('../utils/helpers');
const {
  createApiContext,
  createCompany,
  createPricing,
  createTruckOwner,
} = require('../utils/api');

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

  // بتتنفذ مرة واحدة لكل worker: بتجهّز الداتا بالـ API (شركة + تسعير + صاحب عربية)
  cardPrereqs: [
    async ({}, use) => {
      const api = await createApiContext();
      const pricing = validPricing();
      const company = uniqueName('شركة Auto-API');
      const owner = uniqueName('صاحب عربية API');

      const companyId = await createCompany(api, { name: company });
      await createPricing(api, companyId, pricing);
      await createTruckOwner(api, { name: owner, phone: uniquePhone() });
      await api.dispose();

      await use({ company, owner, pricing });
    },
    { scope: 'worker', timeout: 60000 },
  ],
});

exports.expect = base.expect;
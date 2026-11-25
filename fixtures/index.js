const base = require('@playwright/test');
const { CompaniesPage } = require('../pages/CompaniesPage');
const { TruckOwnersPage } = require('../pages/TruckOwnersPage');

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
});

exports.expect = base.expect;
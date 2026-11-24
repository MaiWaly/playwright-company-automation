const base = require('@playwright/test');
const { CompaniesPage } = require('../pages/CompaniesPage');

exports.test = base.test.extend({
  companiesPage: async ({ page }, use) => {
    const companiesPage = new CompaniesPage(page);
    await companiesPage.open();
    await use(companiesPage);
  },
});

exports.expect = base.expect;
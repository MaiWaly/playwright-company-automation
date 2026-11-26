const { todayISO } = require('../utils/helpers');

const validPricing = () => ({
  companyPrice: 700,
  startDate: todayISO(),
  ownerPrice: 650,
  ownerDiscount: 10,
  officePrice: 630,
  officeDiscount: 15,
});

module.exports = { validPricing };
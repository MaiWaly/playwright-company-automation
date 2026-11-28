const { todayISO } = require('../utils/helpers');

const validPricing = () => ({
  companyPrice: 700,
  startDate: todayISO(),
  ownerPrice: 650,
  ownerDiscount: 10,
  ownerDiscountIsPercent: true,
  officePrice: 630,
  officeDiscount: 15,
  officeDiscountIsPercent: true,
});

module.exports = { validPricing };
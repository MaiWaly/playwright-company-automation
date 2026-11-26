const { uniqueName, uniquePermit, todayISO } = require('../utils/helpers');

const validCard = ({ company, owner }) => ({
  permitNumber: uniquePermit(),
    loadDate: todayISO(),
  unloadDate: todayISO(),
  company,
  owner,
  driverName: uniqueName('سائق'),
  weight: 10,
  paidAmount: 2400,
  notes: 'تست تم من الأوتوميشن',
});

module.exports = { validCard };
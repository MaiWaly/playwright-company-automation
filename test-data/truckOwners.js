const { uniqueName, uniquePhone } = require('../utils/helpers');

const validTruckOwner = () => ({
  name: uniqueName('سواق تست'),
  phone: uniquePhone(),
  notes: 'تم الإنشاء بواسطة الأتمتة',
});

const similarOfficeOwner = () => ({
  name: uniqueName('مكتب تست'),
  phone: uniquePhone(),
  isSimilarOffice: true,
});

module.exports = { validTruckOwner, similarOfficeOwner };
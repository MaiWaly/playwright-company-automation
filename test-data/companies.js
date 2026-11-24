const { uniqueName } = require('../utils/helpers');

const validCompany = () => ({
  name: uniqueName(),
  notes: 'تم الإنشاء بواسطة الأتمتة',
});

const companyWithVat = () => ({
  name: uniqueName('شركة ضريبة'),
  hasVat: true,
});

const similarOffice = () => ({
  name: uniqueName('مكتب مماثل'),
  isSimilarOffice: true,
});

module.exports = { validCompany, companyWithVat, similarOffice };
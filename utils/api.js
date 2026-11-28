const fs = require('fs');
const { request } = require('@playwright/test');

// بيقرا التوكن من الجلسة المحفوظة (.auth/user.json)
function getAuthToken() {
  const state = JSON.parse(fs.readFileSync('.auth/user.json', 'utf-8'));
  for (const origin of state.origins) {
    const item = origin.localStorage.find((i) => i.name === 'auth_token');
    if (item) return item.value.replace(/^"|"$/g, ''); // لو متخزن بين علامات تنصيص
  }
  throw new Error('auth_token not found in .auth/user.json');
}

async function createApiContext() {
  return request.newContext({
    baseURL: process.env.API_URL,
    ignoreHTTPSErrors: true, // شهادة self-signed في بيئة الاختبار
    extraHTTPHeaders: { Authorization: `Bearer ${getAuthToken()}` },
  });
}

// بيبعت POST وبيشيل الـ call log من أي خطأ (فيه التوكن)
async function post(api, url, data) {
  try {
    return await api.post(url, { data });
  } catch (err) {
    throw new Error(String(err.message).split('Call log')[0].trim());
  }
}

// بترجّع id الشركة الجديدة (الـ response رقم مباشر)
async function createCompany(
  api,
  { name, notes = '', isVatApplicable = false, isOffice = false },
) {
  const response = await post(api, '/api/company/Create', {
    name,
    notes,
    isVatApplicable,
    isOffice,
  });
  if (!response.ok()) {
    throw new Error(`Create company failed: ${response.status()} ${await response.text()}`);
  }
  return Number(await response.text());
}

// بترجّع id فترة السعر (الـ response رقم مباشر)
async function createPricing(
  api,
  companyId,
  {
    companyPrice,
    startDate, // yyyy-mm-dd
    ownerPrice,
    ownerDiscount = 0,
    ownerDiscountIsPercent = true,
    officePrice,
    officeDiscount = 0,
    officeDiscountIsPercent = true,
  },
) {
  const response = await post(api, '/api/CompanyPricePeriod', {
    companyId,
    tonPrice: companyPrice,
    fromDate: `${startDate}T00:00:00.000Z`,
    ownerTonPrice: ownerPrice,
    ownerDiscountAmount: ownerDiscount,
    isOwnerDiscountPercentage: ownerDiscountIsPercent,
    clientTonPrice: officePrice,
    clientDiscountAmount: officeDiscount,
    isClientDiscountPercentage: officeDiscountIsPercent,
  });
  if (!response.ok()) {
    throw new Error(`Create pricing failed: ${response.status()} ${await response.text()}`);
  }
  return Number(await response.text());
}


// بترجّع id صاحب العربية (الـ response رقم مباشر)
// isOffice = سويتش "مكتب مماثل" (اسمه isClient في الـ API)
async function createTruckOwner(api, { name, phone, notes = null, isOffice = false }) {
  const response = await post(api, '/api/truckowner/Create', {
    name,
    phone,
    notes,
    isClient: isOffice,
  });
  if (!response.ok()) {
    throw new Error(`Create truck owner failed: ${response.status()} ${await response.text()}`);
  }
  return Number(await response.text());
}

module.exports = { createApiContext, createCompany, createPricing, createTruckOwner };
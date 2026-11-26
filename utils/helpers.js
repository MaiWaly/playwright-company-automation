function uniqueName(prefix = 'شركة autotest') {
  return `${prefix} ${Date.now()}`;
}

// رقم موبايل مصري صحيح: 11 رقم ويبدأ بـ 01
function uniquePhone() {
  const rest = String(Math.floor(Math.random() * 1e8)).padStart(8, '0');
  return `010${rest}`;
}

// رقم إذن فريد (8 أرقام) عشان ما يتكررش بين التستات
function uniquePermit() {
  return String(Date.now()).slice(-8);
}
// تاريخ النهارده بصيغة yyyy-mm-dd (بتوقيت الجهاز)
function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

module.exports = { uniqueName, uniquePhone, uniquePermit, todayISO };


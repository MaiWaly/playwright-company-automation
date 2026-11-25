function uniqueName(prefix = 'شركة autotest') {
  return `${prefix} ${Date.now()}`;
}

// رقم موبايل مصري صحيح: 11 رقم ويبدأ بـ 01
function uniquePhone() {
  const rest = String(Math.floor(Math.random() * 1e8)).padStart(8, '0');
  return `010${rest}`;
}

module.exports = { uniqueName, uniquePhone };


function uniqueName(prefix = 'شركة autotest') {
  return `${prefix} ${Date.now()}`;
}

module.exports = { uniqueName };

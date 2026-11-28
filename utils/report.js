// بيحط الداتا اللي استخدمها التست كمرفق في تقرير Playwright
async function attachTestData(testInfo, data, name = 'test-data') {
  await testInfo.attach(name, {
    body: JSON.stringify(data, null, 2),
    contentType: 'application/json',
  });
}

module.exports = { attachTestData };
const { test, expect } = require('@playwright/test');

test('Повний життєвий цикл улюбленця (CRUD)', async ({ request }) => {
  const petId = Math.floor(Math.random() * 1000000);
  console.log(`Починаємо тест для котика з ID: ${petId}`);

  // 1. CREATE (POST)
  const createResponse = await request.post('pet', {
    data: { id: petId, name: "QA-Student-Cat", status: "available" }
  });
  expect(createResponse.ok()).toBeTruthy();
  const createdPet = await createResponse.json();
  expect(createdPet.name).toBe("QA-Student-Cat");
  console.log('Котик успішно створений!');

  // 2. READ (GET)
  const getResponse = await request.get(`pet/${petId}`);
  expect(getResponse.status()).toBe(200);
  const fetchedPet = await getResponse.json();
  expect(fetchedPet.id).toBe(petId);
  console.log('Котик успішно знайдений у базі!');

  // 3. DELETE
  const deleteResponse = await request.delete(`pet/${petId}`);
  expect(deleteResponse.status()).toBe(200);
  console.log('Котик успішно видалений!');

  // 4. VERIFY DELETED (GET)
  const verifyDelete = await request.get(`pet/${petId}`);
  expect(verifyDelete.status()).toBe(404);
  console.log('Перевірка підтвердила: котика більше немає (404 Not Found).');
});
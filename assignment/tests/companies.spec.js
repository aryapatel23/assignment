// tests/companies.spec.js
import { test, expect } from '@playwright/test';

const BASE_URL = '/api/companies';

test.describe('Companies API Tests', () => {

  // 1. GET /api/companies/count
  test.describe('GET /count', () => {
    test('returns total number of companies without filters', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/count`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(typeof data.count).toBe('number');
      expect(data.count).toBeGreaterThanOrEqual(0);
    });

    test('returns fewer companies when filtering by name', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/count?name=Microsoft`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.count).toBeGreaterThanOrEqual(0);
    });

    test('returns 0 for non-existing company name', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/count?name=NonExistingCompany`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.count).toBe(0);
    });
  });

  // 2. GET /api/companies/top-paid
  test.describe('GET /top-paid', () => {
    test('returns max 5 items by default', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/top-paid`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.items.length).toBeLessThanOrEqual(5);
    });

    test('returns companies sorted by baseSalary descending', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/top-paid?limit=10`);
  expect(response.ok()).toBeTruthy();
  const data = await response.json();
  expect(data.items.length).toBeGreaterThan(0);

  for (let i = 1; i < data.items.length; i++) {
    const prevBase = data.items[i - 1].salaryBand?.base;
    const currBase = data.items[i].salaryBand?.base;
    expect(typeof prevBase).toBe('number');
    expect(typeof currBase).toBe('number');
    expect(prevBase).toBeGreaterThanOrEqual(currBase);
  }
});


    test('respects the limit parameter', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/top-paid?limit=10`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.items.length).toBeLessThanOrEqual(10);
    });
  });

  // 3. GET /api/companies/by-skill/:skill
  test.describe('GET /by-skill/:skill', () => {
    test('returns companies with the given skill', async ({ request }) => {
      const skill = 'DSA';
      const response = await request.get(`${BASE_URL}/by-skill/${skill}`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.items.every(item => item.hiringCriteria.skills.some(s => s.toLowerCase() === skill.toLowerCase()))).toBeTruthy();
    });

    test('works case-insensitively', async ({ request }) => {
      const skillLower = 'dsa';
      const skillUpper = 'DSA';
      const resp1 = await request.get(`${BASE_URL}/by-skill/${skillLower}`);
      const resp2 = await request.get(`${BASE_URL}/by-skill/${skillUpper}`);
      const data1 = await resp1.json();
      const data2 = await resp2.json();
      expect(data1.count).toBe(data2.count);
    });

    test('returns empty result for non-existing skill', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/by-skill/NonExistingSkill`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.count).toBe(0);
    });
  });

  // 4. GET /api/companies/by-location/:location
  test.describe('GET /by-location/:location', () => {
    test('returns companies at given location', async ({ request }) => {
      const location = 'Hyderabad';
      const response = await request.get(`${BASE_URL}/by-location/${location}`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.items.every(item => item.location.toLowerCase() === location.toLowerCase())).toBeTruthy();
    });

    test('works case-insensitively', async ({ request }) => {
      const loc1 = 'Hyderabad';
      const loc2 = 'hyderabad';
      const resp1 = await request.get(`${BASE_URL}/by-location/${loc1}`);
      const resp2 = await request.get(`${BASE_URL}/by-location/${loc2}`);
      const data1 = await resp1.json();
      const data2 = await resp2.json();
      expect(data1.count).toBe(data2.count);
    });

    test('returns empty array for non-existing location', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/by-location/NonExistingCity`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.count).toBe(0);
    });
  });

  // 5. GET /api/companies/headcount-range
  test.describe('GET /headcount-range', () => {
    test('returns companies with headcount >= min', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/headcount-range?min=1000`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.items.every(item => item.headcount >= 1000)).toBeTruthy();
    });

    test('returns companies between min and max', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/headcount-range?min=1000&max=5000`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.items.every(item => item.headcount >= 1000 && item.headcount <= 5000)).toBeTruthy();
    });

    test('handles invalid input gracefully', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/headcount-range?min=abc`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.items.every(item => item.headcount >= 0)).toBeTruthy();
    });
  });

  // 6. GET /api/companies/benefit/:benefit
  test.describe('GET /benefit/:benefit', () => {
    test('returns companies with the given benefit', async ({ request }) => {
      const benefit = 'Insurance';
      const response = await request.get(`${BASE_URL}/benefit/${benefit}`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.items.every(item => item.benefits.some(b => b.toLowerCase().includes(benefit.toLowerCase())))).toBeTruthy();
    });

    test('works case-insensitively', async ({ request }) => {
      const b1 = 'Insurance';
      const b2 = 'insurance';
      const resp1 = await request.get(`${BASE_URL}/benefit/${b1}`);
      const resp2 = await request.get(`${BASE_URL}/benefit/${b2}`);
      const data1 = await resp1.json();
      const data2 = await resp2.json();
      expect(data1.count).toBe(data2.count);
    });

    test('works with partial match', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/benefit/Insurance`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.items.length).toBeGreaterThan(0);
    });

    test('returns empty array for non-existing benefit', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/benefit/NonExistingBenefit`);
      expect(response.ok()).toBeTruthy();
      const data = await response.json();
      expect(data.count).toBe(0);
    });
  });

});

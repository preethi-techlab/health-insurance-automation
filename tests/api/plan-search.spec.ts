
import { test, expect } from "@playwright/test";

test("HIM-2-TC01: Search plans using a valid ZIP code", async ({ request }) => {

  // Send GET request
  const response = await request.get("/api/plans?zip=60564");

  // Validate HTTP status code
  expect(response.status()).toBe(200);

  // Read the response body
  const responseBody = await response.json();

  // Validate response data
  expect(responseBody.zipCode).toBe("60564");
  expect(responseBody.plans).toHaveLength(2);

});


test("HIM-2-TC02: Search ZIP code with no available plans", async ({ request }) => {

  const response = await request.get("/api/plans?zip=99999");
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  expect(responseBody.zipCode).toBe("99999");
  expect(responseBody.plans).toHaveLength(0);

});

test("HIM-2-TC03: Search using an invalid ZIP code", async ({ request }) => {

  const response = await request.get("/api/plans?zip=1234");

  expect(response.status()).toBe(400);

  const responseBody = await response.json();

  expect(responseBody.message).toBe(
    "Please enter a valid 5-digit ZIP code."
  );

});


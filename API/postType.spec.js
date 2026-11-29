import {expect, test} from '@playwright/test'
test("PUTAPI", async ({ request }) => {

  // 1. Create Authentication Token
  const authResponse = await request.post(
    "https://restful-booker.herokuapp.com/auth",
    {
      data: {
        username: "admin",
        password: "password123"
      }
    }
  );

  expect(authResponse.status()).toBe(200);

  const authBody = await authResponse.json();
  const token = authBody.token;

  console.log("Token : ", token);


  // 2. Create Booking
  const createBooking = {
    firstname: "Krish",
    lastname: "A",
    totalprice: 600,
    depositpaid: true,

    bookingdates: {
      checkin: "2026-10-02",
      checkout: "2026-10-05"
    },

    additionalneeds: "Breakfast"
  };

  const postResponse = await request.post(
    "https://restful-booker.herokuapp.com/booking",
    {
      data: createBooking
    }
  );

  expect(postResponse.status()).toBe(200);

  const postBody = await postResponse.json();
  console.log(postBody)

  // 3. Store Booking ID
  const bookingId = postBody.bookingid;

  console.log("Booking Id : ", bookingId);


  // 4. Update Booking Data
  const updateBody = {
    firstname: "Krish Kumar",
    lastname: "A",
    totalprice: 1000,
    depositpaid: true,

    bookingdates: {
      checkin: "2026-11-02",
      checkout: "2026-11-05"
    },

    additionalneeds: "Breakfast and Dinner"
  };


  // 5. Send PUT Request
  const putResponse = await request.put(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      headers: {
        Cookie: `token=${token}`
      },

      data: updateBody
    }
  );


  // 6. Validate Status Code
  console.log("PUT Status : ", putResponse.status());
  console.log("PUT Status Message : ", putResponse.statusText());

  expect(putResponse.status()).toBe(200);
  expect(putResponse.statusText()).toBe("OK");


  // 7. Get PUT Response
  const putResponseBody = await putResponse.json();

  console.log("PUT Response : ", putResponseBody);


});

import { test, expect } from '@playwright/test';

test('PUT API - Update User', async ({ request }) => {

    // 1. Send PUT request
    const response = await request.put(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                id: 1,
                title: "Playwright API Testing",
                body: "Learning PUT method",
                userId: 1
            }
        }
    );

    // 2. Get status code
    console.log("Status Code:", response.status());

    // 3. Get response body
    const responseBody = await response.json();

    console.log("Response Body:", responseBody);

    // 4. Validate response
    expect(response.status()).toBe(200);

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe("Playwright API Testing");
    expect(responseBody.body).toBe("Learning PUT method");

});

import { test, expect } from '@playwright/test';

test('PATCH API - Update Job', async ({ request }) => {

    // 1. Send PATCH request
    const response = await request.patch(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                title: "Updated Playwright API Testing"
            }
        }
    );

    // 2. Get status code
    console.log("Status Code:", response.status());

    // 3. Get response body
    const responseBody = await response.json();

    console.log("Response Body:", responseBody);

    // 4. Validate response
    expect(response.status()).toBe(200);

    expect(responseBody.id).toBe(1);

    expect(responseBody.title).toBe(
        "Updated Playwright API Testing"
    );

});

import { test, expect } from '@playwright/test';

test('DELETE API - Delete User', async ({ request }) => {

    // 1. Send DELETE request
    const response = await request.delete(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    // 2. Get status code
    console.log("Status Code:", response.status());

    // 3. Get response body
    const responseBody = await response.json();

    console.log("Response Body:", responseBody);

    // 4. Validate response
    expect(response.status()).toBe(200);

});
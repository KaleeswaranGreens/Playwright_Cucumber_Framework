import { expect, test } from "@playwright/test";

test("getAPI", async ({ request }) => {
  //Sent GET Request
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1",
  );

  //Check the HTTPS Status Code
  expect(response.status()).toBe(200);
  console.log("Status Code : ", response.status());
  console.log("Status Message : ", response.statusText());
  expect(response.statusText()).toBe("OK");

  //Convert response into json
  const responseBody = await response.json();
  console.log(responseBody);

  //validate response data
  expect(responseBody.title).toBeTruthy();
});
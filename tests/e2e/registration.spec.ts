import { test } from "@playwright/test";
import RegistrationPage from "../../pages/RegistrationPage";
import accountDetails from "../data/accountDetails.json";
import addressDetails from "../data/addressDetails.json";

test.describe("Home page Tests", () => {
  test("User Registration Test", async ({ page, baseURL }) => {
    // Clear cookies BEFORE navigation
    await page.context().clearCookies();

    // Navigate to the site
    await page.goto(baseURL!);

    // Clear storage after navigation (must be on correct origin)
    await page.evaluate(() => {
      window.localStorage.clear();
      window.sessionStorage.clear();
    });

    let registrationPage = new RegistrationPage(page);

    // Click the "Signup / Login" link to open the registration form
    await page.getByRole('link', { name: /signup|login/i }).click();

    // Generate unique credentials for each run
    const uniqueId = Date.now();
    const NAME = `Najrul${uniqueId}`;
    const EMAIL = `najrul${uniqueId}@brainstation-23.com`;

    // Step 1: Fill name/email and submit
    await registrationPage.regWithCredentials(NAME, EMAIL);

    // Step 2: Fill account details from JSON
    const validAccountDetails = {
      ...accountDetails,
      title: (accountDetails.title === "Mr" ? "Mr" : "Mrs") as "Mr" | "Mrs"
    };
    await registrationPage.fillAccountDetails(validAccountDetails);

    // Step 3: Fill address details from JSON
    await registrationPage.fillAddressDetails(addressDetails);

    // Step 4: Submit and validate account creation
    await registrationPage.submitAndValidateAccountCreation(NAME);
  });
});

import { Locator, Page } from "@playwright/test";

type RegisterData = {
  firstName: string;
  lastName: string;
  dob: string;
  email: string;
  password: string;
  country: string;
  postalCode: string;
  houseNumber: string;
  street: string;
  city: string;
  state: string;
  phoneNumber: string;
};

export class RegisterPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly dateOfBirthInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly countrySelect: Locator;
  readonly postalCodeInput: Locator;
  readonly houseNumberInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly phoneNumberInput: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="first-name"]');
    this.lastNameInput = page.locator('[data-test="last-name"]');
    this.dateOfBirthInput = page.locator('[data-test="dob"]');
    this.emailInput = page.locator('[data-test="email"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.countrySelect = page.locator('[data-test="country"]');
    this.postalCodeInput = page.locator('[data-test="postal_code"]');
    this.houseNumberInput = page.locator('[data-test="house_number"]');
    this.streetInput = page.locator('[data-test="street"]');
    this.cityInput = page.locator('[data-test="city"]');
    this.stateInput = page.locator('[data-test="state"]');
    this.phoneNumberInput = page.locator('[data-test="phone"]');
    this.registerButton = page.locator('[data-test="register-submit"]');
  }

  //actions
  async fillRegister(userData: RegisterData) {
    await this.firstNameInput.fill(userData.firstName);
    await this.lastNameInput.fill(userData.lastName);
    await this.dateOfBirthInput.fill(userData.dob);
    await this.emailInput.fill(userData.email);
    await this.passwordInput.fill(userData.password);
    if (userData.country) {
      await this.countrySelect.selectOption({
        label: userData.country,
      });
    }
    await this.postalCodeInput.fill(userData.postalCode);
    await this.houseNumberInput.fill(userData.houseNumber);
    // await this.streetInput.fill(userData.street);
    // await this.cityInput.fill(userData.city);
    // await this.stateInput.fill(userData.state);
    await this.phoneNumberInput.fill(userData.phoneNumber);
  }
  async editAddress(userData: RegisterData) {
    await this.streetInput.fill(userData.street);

    await this.cityInput.fill(userData.city);

    await this.stateInput.fill(userData.state);
  }

  //need to fix to later cuz its hardcoded
  async submitRegistrationForm() {
    await this.registerButton.click();
    // مش لازم ننقله غصب عنه عصفحة تسجيل الدخول بعد التسجيل الناجح، بس ممكن نضيفه في الاختبار نفسه بعد التأكد من نجاح التسجيل
    // await this.page.goto('https://practicesoftwaretesting.com/auth/login');
  }
}

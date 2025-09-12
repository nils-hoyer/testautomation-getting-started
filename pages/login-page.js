import { Header } from './components/header.js';

export class LoginPage {

  constructor(page) {
    this.page = page;
    this.header = new Header(page);
    this.inputEmail = page.getByTestId('login-email');
    this.inputPassword = page.getByTestId('login-password');
    this.buttonLogin = page.getByTestId('login-button');
  }

  async login(userName, password) {
    await this.inputEmail.fill(userName);
    await this.inputPassword.fill(password);
    await this.buttonLogin.click();
  }

  async goto() {
    await this.page.goto('login');
  }

}
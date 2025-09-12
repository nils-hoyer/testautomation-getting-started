export class Header {

  constructor(page) {
    this.page = page;
    this.containerUserAvatar = page.getByTestId('user-avatar')
  }
  
}
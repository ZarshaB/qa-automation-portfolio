import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';

describe('SauceDemo shopping flow', () => {
  beforeEach(() => {
    LoginPage.visit();
    LoginPage.login('standard_user', 'secret_sauce');
  });

  it('logs in and shows the products page', () => {
    InventoryPage.pageTitle().should('contain', 'Products');
    InventoryPage.productItems().should('have.length.greaterThan', 0);
  });

  it('adds a product to the cart', () => {
    InventoryPage.addToCartButton('Sauce Labs Backpack').click();
    InventoryPage.cartBadge().should('contain', '1');
  });

  it('sorts products by price', () => {
    InventoryPage.sortDropdown().select('lohi');
    InventoryPage.productItems().first().should('be.visible');
  });
});
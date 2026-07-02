class InventoryPage {
  pageTitle() {
    return cy.get('.title');
  }

  productItems() {
    return cy.get('.inventory_item');
  }

  addToCartButton(productName) {
    return cy.contains('.inventory_item', productName)
      .find('button');
  }

  cartBadge() {
    return cy.get('.shopping_cart_badge');
  }

  sortDropdown() {
    return cy.get('[data-test="product-sort-container"]');
  }
}

export default new InventoryPage();
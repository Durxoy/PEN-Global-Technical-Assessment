export default class InventoryPage {
  addToCart(productName) {
    cy.contains('.inventory_item', productName).contains('button', 'Add to cart').click()
  }

  cartBadge() {
    return cy.get('.shopping_cart_badge')
  }

  openCart() {
    cy.get('.shopping_cart_link').click()
    cy.url().should('include', '/cart.html')
  }
}

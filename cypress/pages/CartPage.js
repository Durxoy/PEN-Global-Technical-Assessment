export default class CartPage {
  itemNames() {
    return cy.get('.cart_item .inventory_item_name')
  }

  checkout() {
    cy.get('#checkout').click()
    cy.url().should('include', '/checkout-step-one.html')
  }
}

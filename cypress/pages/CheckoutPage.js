export default class CheckoutPage {
  submitInformation({ firstName, lastName, postalCode }) {
    // .type() rejects an empty string, so empty fields are skipped
    if (firstName) cy.get('#first-name').type(firstName)
    if (lastName) cy.get('#last-name').type(lastName)
    if (postalCode) cy.get('#postal-code').type(postalCode)
    cy.get('#continue').click()
  }

  errorMessage() {
    return cy.get('[data-test="error"]')
  }

  itemNames() {
    return cy.get('.cart_item .inventory_item_name')
  }

  subtotal() {
    return cy.get('.summary_subtotal_label')
  }

  finish() {
    cy.get('#finish').click()
  }

  confirmation() {
    return cy.get('.complete-header')
  }
}

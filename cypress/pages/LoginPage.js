export default class LoginPage {
  login(username, password) {
    cy.visit('/')
    cy.get('#user-name').type(username)
    cy.get('#password').type(password, { log: false })
    cy.get('#login-button').click()
    cy.url().should('include', '/inventory.html')
  }
}

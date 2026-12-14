import LoginPage from '../pages/LoginPage'
import InventoryPage from '../pages/InventoryPage'
import CartPage from '../pages/CartPage'
import CheckoutPage from '../pages/CheckoutPage'

const login = new LoginPage()
const inventory = new InventoryPage()
const cart = new CartPage()
const checkout = new CheckoutPage()

const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light']
const customer = { firstName: 'John', lastName: 'Doe', postalCode: '1207' }

const shouldListProducts = (elements) =>
  elements.should(($els) => {
    expect([...$els].map((el) => el.innerText)).to.deep.equal(products)
  })

describe('Cart and checkout', () => {
  beforeEach(() => {
    login.login('standard_user', 'secret_sauce')
    products.forEach((name) => inventory.addToCart(name))
    inventory.cartBadge().should('have.text', String(products.length))
    inventory.openCart()
    shouldListProducts(cart.itemNames())
    cart.checkout()
  })

  it('completes checkout with the added products', () => {
    checkout.submitInformation(customer)
    cy.url().should('include', '/checkout-step-two.html')
    shouldListProducts(checkout.itemNames())
    checkout.subtotal().should('contain', '$39.98')
    checkout.finish()
    checkout.confirmation().should('have.text', 'Thank you for your order!')
  })

  const requiredFields = [
    ['firstName', 'First Name'],
    ['lastName', 'Last Name'],
    ['postalCode', 'Postal Code'],
  ]

  requiredFields.forEach(([field, label]) => {
    it(`requires ${label}`, () => {
      checkout.submitInformation({ ...customer, [field]: '' })
      checkout.errorMessage().should('have.text', `Error: ${label} is required`)
    })
  })
})

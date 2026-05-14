/// <reference types="cypress" />

const loginPage = require('../pages/loginPage')
const inventoryPage = require('../pages/InventoryPage')
const inventoryItemPage = require('../pages/InventoryItemPage')
const headerPage = require('../pages/headerPage')
const cartPage = require('../pages/cartPage')
const checkoutPage = require('../pages/checkoutPage')

describe('Test Suite - Browse', () => {

  let users
  let password
  let products
  let customer
  let checkoutMessages

  before(() => {
    cy.fixture('users').then((data) => {
      users = data
    })

    cy.fixture('products').then(data => {
      products = data;
    });

    cy.fixture('customer').then(data => {
      customer = data;
    });

    cy.fixture('checkoutMessages').then(data => {
      checkoutMessages = data;
    });
  })

  beforeEach(() => {
    cy.visit('/')
    password = Cypress.env('password')

    loginPage
      .inputCredentials(users.standard_user, password)
      .submitCredentials()

    inventoryPage.assertPage()
  })

  context('Navegar entre as paginas', () => {
    it('TC07 - Navegar entre as paginas usando os botões', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.contains(inventoryPage.elements.inventoryItemName, randomProduct.name)
          .parents(inventoryPage.elements.inventoryItem)
          .as('selectedItem')
          .within(() => {
            cy.get('button').click()
          })

        cy.get(headerPage.elements.shoppingCartBadge)
          .should('be.visible')
          .and('have.text', '1')

        cy.get('@selectedItem')
          .find('button')
          .should('be.visible')
          .and('contain', 'Remove')

        cy.get(headerPage.elements.shoppingCart)
          .click()

        cy.get(cartPage.elements.continueShopping)
          .click()

        cy.get(headerPage.elements.shoppingCart)
          .click()

        cy.get(cartPage.elements.checkout)
          .click()

        cy.get(checkoutPage.elements.cancel)
          .click()

        cy.get(cartPage.elements.continueShopping)
          .click()

        cy.get(headerPage.elements.shoppingCart)
          .click()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.checkoutFlow(customer.firstName, customer.lastName, customer.postalCode)

        cy.get(checkoutPage.elements.backToHome)
          .click()

        inventoryPage.assertPage()
      })
    })

    it('TC07 - Navegar entre as paginas usando os menu hamburger', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.contains(inventoryPage.elements.inventoryItemName, randomProduct.name)
          .parents(inventoryPage.elements.inventoryItem)
          .as('selectedItem')
          .within(() => {
            cy.get('button').click()
          })

        cy.get(headerPage.elements.shoppingCartBadge)
          .should('be.visible')
          .and('have.text', '1')

        cy.get('@selectedItem')
          .find('button')
          .should('be.visible')
          .and('contain', 'Remove')

        cy.get(headerPage.elements.shoppingCart)
          .click()

        cy.get(headerPage.elements.hambugerMenu)
          .click()

        cy.get(headerPage.elements.allItensMenu)
          .click()

        cy.get(headerPage.elements.shoppingCart)
          .click()

        cy.get(cartPage.elements.checkout)
          .click()
        
        cy.get(headerPage.elements.hambugerMenu)
          .click()

        cy.get(headerPage.elements.allItensMenu)
          .click()

        cy.get(headerPage.elements.shoppingCart)
          .click()

        cy.get(cartPage.elements.continueShopping)
          .click()

        cy.get(headerPage.elements.shoppingCart)
          .click()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.checkoutFlow(customer.firstName, customer.lastName, customer.postalCode)

        cy.get(checkoutPage.elements.backToHome)
          .click()

        inventoryPage.assertPage()

      })
    });
  })

})
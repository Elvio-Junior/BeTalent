/// <reference types="cypress" />

const loginPage = require('../pages/loginPage')
const inventoryPage = require('../pages/InventoryPage')
const headerPage = require('../pages/headerPage')

describe('Test Suite - Logout', () => {

  let users
  let password

  before(() => {
    cy.fixture('users').then((data) => {
      users = data
    })
  })

  beforeEach(() => {
    cy.visit('/')
    password = Cypress.env('password')
  })

  context('Efetuar o logout', () => {
    it('TC08 - Logout do Sistema', { tags: ['@smoke', '@regression'] }, () => {

      loginPage
        .inputCredentials(users.standard_user, password)
        .submitCredentials()

      inventoryPage.assertPage()

      cy.get(headerPage.elements.hambugerMenu)
        .click()

      cy.get(headerPage.elements.logoutMenu)
        .click()

      loginPage.assertPage()


    })
  })

})
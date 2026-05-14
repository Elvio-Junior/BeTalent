/// <reference types="cypress" />

const loginPage = require('../pages/loginPage')
const inventoryPage = require('../pages/InventoryPage')

describe('Test Suite - Inventory', () => {

  let users
  let password
  let productSort
  let products

  before(() => {
    cy.fixture('users').then((data) => {
      users = data
    })

    cy.fixture('productSort').then(data => {
      productSort = data;
    });

    cy.fixture('products').then(data => {
      products = data;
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

  context('Ordenar produtos', () => {
    it('TC03 - Ordenar produtos Name A to Z', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.get(inventoryPage.elements.produtSorter)
        .select(productSort.name_a_to_z)

      const sortedProducts = [...products].sort((a, b) =>
          a.name.localeCompare(b.name)
      )

      const expectedFirstProduct = sortedProducts[0].name

      cy.get(inventoryPage.elements.inventoryItemName)
        .first()
        .invoke('text')
        .then((actualFirstProduct) => {
          expect(actualFirstProduct).to.equal(expectedFirstProduct)
      })
    })

    it('TC03 - Ordenar produtos Name Z to A', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.get(inventoryPage.elements.produtSorter)
        .select(productSort.name_z_to_a)

      const sortedProducts = [...products].sort((a, b) =>
          b.name.localeCompare(a.name)
      )

      const expectedLastProduct = sortedProducts[0].name

      cy.get(inventoryPage.elements.inventoryItemName)
        .first()
        .invoke('text')
        .then((actualFirstProduct) => {
          expect(actualFirstProduct).to.equal(expectedLastProduct)
        })
    })

    it('TC03 - Ordenar produtos Price Low to High', { tags: ['@regression'] }, () => {
      
      cy.get(inventoryPage.elements.produtSorter)
        .select(productSort.price_low_to_high)

      const sortedProducts = [...products].sort((a, b) =>
          parseFloat(a.price) - parseFloat(b.price)
      )

      const expectedFirstProduct = sortedProducts[0].name

      cy.get(inventoryPage.elements.inventoryItemName)
        .first()
        .invoke('text')
        .then((actualFirstProduct) => {
          expect(actualFirstProduct).to.equal(expectedFirstProduct)
        })
    })

    it('TC03 - Ordenar produtos Price High to low', { tags: ['@regression'] }, () => {
      
      cy.get(inventoryPage.elements.produtSorter)
        .select(productSort.price_high_to_low)

      const sortedProducts = [...products].sort((a, b) =>
          parseFloat(b.price) - parseFloat(a.price)
      )

      const expectedFirstProduct = sortedProducts[0].name

      cy.get(inventoryPage.elements.inventoryItemName)
        .first()
        .invoke('text')
        .then((actualFirstProduct) => {
          expect(actualFirstProduct).to.equal(expectedFirstProduct)
        })
    })
  })
})
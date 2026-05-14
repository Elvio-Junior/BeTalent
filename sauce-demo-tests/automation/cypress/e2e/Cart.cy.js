/// <reference types="cypress" />

const loginPage = require('../pages/loginPage')
const inventoryPage = require('../pages/InventoryPage')
const inventoryItemPage = require('../pages/InventoryItemPage')
const headerPage = require('../pages/headerPage')
const cartPage = require('../pages/cartPage')
const checkoutPage = require('../pages/checkoutPage')

describe('Test Suite - Cart', () => {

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

  context('Adicionar Produtos ao Carrinho', () => {
    it('TC04 - Adicionar 1 produto pelo botão Add to Cart', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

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
      })
    });

    it('TC04 - Adicionar 1 produto pela descrição do produto', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

        cy.contains(inventoryPage.elements.inventoryItemName, randomProduct.name)
          .click()

        inventoryItemPage.assertPage()

        cy.get(inventoryItemPage.elements.addToCart)
          .click()

        cy.get(headerPage.elements.shoppingCartBadge)
          .should('be.visible')
          .and('have.text', '1')

        cy.get(inventoryItemPage.elements.removeToCart)
          .should('be.visible') 
      })
    });

  })

  context('Remover Produtos ao Carrinho', () => {
    it('TC05 - Remover 1 produto adicionado pelo botão Add to Cart', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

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

        cy.get('@selectedItem')
          .find('button')
          .click()

        cy.get('@selectedItem')
          .find('button')
          .should('be.visible')
          .and('contain', 'Add to cart')

        cy.get(headerPage.elements.shoppingCartBadge)
          .should('not.exist')
      })
    });

    it('TC05 - Remover 1 produto adicionado pela descrição do produto', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

        cy.contains(inventoryPage.elements.inventoryItemName, randomProduct.name)
          .click()

        inventoryItemPage.assertPage()

        cy.get(inventoryItemPage.elements.addToCart)
          .click()

        cy.get(headerPage.elements.shoppingCartBadge)
          .should('be.visible')
          .and('have.text', '1')

        cy.get(inventoryItemPage.elements.removeToCart)
          .should('be.visible') 

        cy.get(inventoryItemPage.elements.removeToCart)
          .click()

        cy.get(headerPage.elements.shoppingCartBadge)
          .should('not.exist')

        cy.get(inventoryItemPage.elements.addToCart)
          .should('be.visible') 
      })
    });

  })

  context('Finalizar compra', () => {
    it('TC06 - Finalizar compra de 1 produto adicionado pelo botão Add to Cart', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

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

        cartPage.assertPage()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.assertPage()

        checkoutPage.checkoutFlow(customer.firstName, customer.lastName, customer.postalCode)

        checkoutPage.assertcheckoutFlow(checkoutMessages.orderMessage, checkoutMessages.completeMessage)
      })
    });

    it('TC06 - Finalizar compra de 1 produto adicionado pela descrição do produto', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

        cy.contains(inventoryPage.elements.inventoryItemName, randomProduct.name)
          .click()

        inventoryItemPage.assertPage()

        cy.get(inventoryItemPage.elements.addToCart)
          .click()

        cy.get(headerPage.elements.shoppingCartBadge)
          .should('be.visible')
          .and('have.text', '1')

        cy.get(inventoryItemPage.elements.removeToCart)
          .should('be.visible') 

        cy.get(headerPage.elements.shoppingCart)
          .click()

        cartPage.assertPage()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.assertPage()

        checkoutPage.checkoutFlow(customer.firstName, customer.lastName, customer.postalCode)
        
        checkoutPage.assertcheckoutFlow(checkoutMessages.orderMessage, checkoutMessages.completeMessage)

      })
    });

  })

  context('Validar Campos Obrigatórios do Cliente', () => {
    it('TC06 - Não informar nenhum dado de cliente', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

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

        cartPage.assertPage()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.assertPage()

        checkoutPage.checkoutFlow('', '', '')

        cy.log(checkoutMessages.firstName);

        checkoutPage.assertErrorMessage(checkoutMessages.firstNameRequired)
      })
    })

    it('TC06 - Informar somente primeiro nome de cliente', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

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

        cartPage.assertPage()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.assertPage()

        checkoutPage.checkoutFlow(customer.firstName, '', '')

        cy.log(checkoutMessages.firstName);

        checkoutPage.assertErrorMessage(checkoutMessages.lastNameRequired)
      })
    })

    it('TC06 - Informar somente ultimo nome de cliente', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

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

        cartPage.assertPage()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.assertPage()

        checkoutPage.checkoutFlow('', customer.lastName, '')

        cy.log(checkoutMessages.firstName);

        checkoutPage.assertErrorMessage(checkoutMessages.firstNameRequired)
      })
    })

    it('TC06 - Informar somente postal code de cliente', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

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

        cartPage.assertPage()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.assertPage()

        checkoutPage.checkoutFlow('', '', customer.postalCode)

        cy.log(checkoutMessages.firstName);

        checkoutPage.assertErrorMessage(checkoutMessages.firstNameRequired)
      })
    })

    it('TC06 - Informar primeiro e ultimo nome de cliente', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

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

        cartPage.assertPage()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.assertPage()

        checkoutPage.checkoutFlow(customer.firstName, customer.lastName, '')

        cy.log(checkoutMessages.firstName);

        checkoutPage.assertErrorMessage(checkoutMessages.postalCodeRequired)
      })
    })

    it('TC06 - Informar primeiro nome e postal code de cliente', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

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

        cartPage.assertPage()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.assertPage()

        checkoutPage.checkoutFlow(customer.firstName, '', customer.postalCode)

        cy.log(checkoutMessages.firstName);

        checkoutPage.assertErrorMessage(checkoutMessages.lastNameRequired)
      })
    })

    it('TC06 - Informar ultimo nome e postal code de cliente', { tags: ['@smoke', '@regression'] }, () => {
      
      cy.fixture('products').then((products) => {

        const randomProduct = products[Math.floor(Math.random() * products.length)]

        cy.log(`Produto selecionado: ${randomProduct.name}`)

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

        cartPage.assertPage()

        cy.get(cartPage.elements.checkout)
          .click()

        checkoutPage.assertPage()

        checkoutPage.checkoutFlow('', customer.lastName, customer.postalCode)

        cy.log(checkoutMessages.firstName);

        checkoutPage.assertErrorMessage(checkoutMessages.firstNameRequired)
      })
    })

  })
})
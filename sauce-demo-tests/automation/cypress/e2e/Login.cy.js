/// <reference types="cypress" />

const loginPage = require('../pages/loginPage')
const inventoryPage = require('../pages/InventoryPage')

describe('Test Suite - Login', () => {

  let users
  let password
  let loginMessages

  before(() => {
    cy.fixture('users').then((data) => {
      users = data
    })

    cy.fixture('loginMessages').then(data => {
      loginMessages = data;
    });
  })

  beforeEach(() => {
    cy.visit('/')
    password = Cypress.env('password')
  })

  context('Cenario Positivo', () => {
    it('TC01 - Login válido', { tags: ['@smoke', '@regression'] }, () => {

      loginPage
        .inputCredentials(users.standard_user, password)
        .submitCredentials()

      inventoryPage.assertPage()
    })
  })

  context('Cenarios Negativos', () => {
    it('TC02 - Login com usuário inválido', { tags: ['@smoke', '@regression'] }, () => {

      loginPage
        .inputCredentials("standard", password)
        .submitCredentials()

      loginPage.assertErrorMessage(
        loginMessages.userNamePasswordNotMatch
      )
    })
  
    it('TC02 - Login com senha inválida', { tags: ['@smoke', '@regression'] }, () => {

      loginPage
        .inputCredentials(users.standard_user, 'password')
        .submitCredentials()

      loginPage.assertErrorMessage(
        loginMessages.userNamePasswordNotMatch
      )
    })

    it('TC02 - Login com usuário bloqueado', { tags: ['@smoke', '@regression'] }, () => {

      loginPage
        .inputCredentials(users.locked_out_user, password)
        .submitCredentials()

      loginPage.assertErrorMessage(
        loginMessages.userLocked
      )
    })
  })

  context('Validar Campos Obrigatórios', () => {
    it('Informar somente usuário', { tags: ['@regression'] }, () => {

      loginPage
        .inputCredentials(users.standard_user, '')
        .submitCredentials()

      loginPage.assertErrorMessage(
        loginMessages.passwordRequired
      )
    })
  
    it('Informar somente senha', { tags: ['@regression'] }, () => {

      loginPage
        .inputCredentials('', password)
        .submitCredentials()

      loginPage.assertErrorMessage(
        loginMessages.userNameRequired
      )
    })

    it('Não informar nenhuma credencial', { tags: ['@regression'] }, () => {

      loginPage
        .inputCredentials('', '')
        .submitCredentials()

      loginPage.assertErrorMessage(
        loginMessages.userNameRequired
      )
    })
  })
})
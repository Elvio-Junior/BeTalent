/// <reference types="cypress" />

class CartPage {
    elements = {
        continueShopping: '[data-test="continue-shopping"]',
        checkout: '[data-test="checkout"]',
    };

    assertPage() {
        cy.get(this.elements.continueShopping)
            .should('be.visible')

        cy.get(this.elements.checkout)
            .should('be.visible')

    }
}

module.exports = new CartPage();
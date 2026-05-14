/// <reference types="cypress" />

class InventoryItemPage {
    elements = {
        backToProdutcs: '[data-test="back-to-products"]',
        addToCart: '[data-test="add-to-cart"]',
        removeToCart: '[data-test="remove"]'
    };

    assertPage() {
        cy.get(this.elements.backToProdutcs)
            .should('be.visible')

        cy.get(this.elements.addToCart)
            .should('be.visible')
    };
}

module.exports = new InventoryItemPage();
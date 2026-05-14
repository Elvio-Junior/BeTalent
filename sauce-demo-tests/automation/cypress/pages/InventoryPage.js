/// <reference types="cypress" />

class InventoryPage {
    elements = {
        title: '[data-test="title"]',
        produtSorter: '[data-test="product-sort-container"]',
        inventoryList: '[data-test="inventory-list"]',
        inventoryItem: '[data-test="inventory-item"]', 
        inventoryItemName: '[data-test="inventory-item-name"]',
    };

    assertPage() {
        cy.get(this.elements.title)
        .should('be.visible')

        cy.get(this.elements.produtSorter)
        .should('be.visible')

        cy.get(this.elements.inventoryList)
        .should('be.visible')
    };
}

module.exports = new InventoryPage();
/// <reference types="cypress" />

class CheckoutPage {
    elements = {
        firstName: '[data-test="firstName"]',
        lastName: '[data-test="lastName"]',
        postalCode: '[data-test="postalCode"]',
        cancel: '[data-test="cancel"]',
        continue: '[data-test="continue"]',
        finish: '[data-test="finish"]',
        sucessMessage: '[data-test="complete-header"]',
        completeText: '[data-test="complete-text"]',
        backToHome: '[data-test="back-to-products"]',
        messageError: '[data-test="error"]'
    };

    assertPage() {
        cy.get(this.elements.firstName)
            .should('be.visible')

        cy.get(this.elements.lastName)
            .should('be.visible')

        cy.get(this.elements.postalCode)
            .should('be.visible')

        cy.get(this.elements.cancel)
            .should('be.visible')

        cy.get(this.elements.continue)
            .should('be.visible')

    }

    checkoutFlow(firstName, lastName, postalCode) {
        
        if (firstName) {
            cy.get(this.elements.firstName)
                .clear()
                .type(firstName);
        } 

        if (lastName) {
            cy.get(this.elements.lastName)
                .clear()
                .type(lastName);
        } 

        if (postalCode) {
            cy.get(this.elements.postalCode)
                .clear()
                .type(postalCode);
        }

        cy.get(this.elements.continue)
          .click()

        if (firstName && lastName && postalCode) {
            cy.get(this.elements.finish)
            .click()     
        }

    }

    assertcheckoutFlow(sucessMessage, completeText) {
        cy.get(this.elements.sucessMessage)
            .should('be.visible')
            .and('have.text', sucessMessage);

        cy.get(this.elements.completeText)
            .should('be.visible')
            .and('have.text', completeText);

        cy.get(this.elements.backToHome)
          .should('be.visible')
    }
    
    assertErrorMessage(messageError) {
        cy.get(this.elements.messageError)
            .should('be.visible')
            .and('contain', messageError);
    }
}

module.exports = new CheckoutPage();
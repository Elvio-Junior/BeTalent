/// <reference types="cypress" />

class HeaderPage {
    elements = {
        hambugerMenu: '[id="react-burger-menu-btn"]',
        shoppingCart: '[data-test="shopping-cart-link"]',
        shoppingCartBadge: '[data-test="shopping-cart-badge"]',
        allItensMenu: '[data-test="inventory-sidebar-link"]',
        logoutMenu: '[data-test="logout-sidebar-link"]'
    };
}

module.exports = new HeaderPage();
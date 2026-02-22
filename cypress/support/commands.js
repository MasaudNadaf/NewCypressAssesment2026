
Cypress.Commands.add('uiLogin', (username, password) => {
  cy.visit('/', { failOnStatusCode: false, timeout: 120000 });
  cy.contains('Swag Labs', { timeout: 30000 }).should('be.visible');

  // Username
  cy.get('[data-test="username"]').clear().then($el => {
    if (username) {
      cy.wrap($el).type(username);
    } else {
      cy.wrap($el).should('have.value', '');
    }

    // Password
    cy.get('[data-test="password"]').clear().then($el => {
      if (password) {
        cy.wrap($el).type(password, { log: false });
      } else {
        cy.wrap($el).should('have.value', '');
      }
    });

    cy.get('[data-test="login-button"]').click();
  });
})

Cypress.Commands.add('assertOnInventory', () => {
  cy.url().should('include', '/inventory.html');
  cy.get('.title').should('contain.text', 'Products');
});

Cypress.Commands.add('logout', () => {
  cy.get('#react-burger-menu-btn').click();
  cy.get('#logout_sidebar_link').click();
  cy.url().should('eq', `${Cypress.config().baseUrl}/`);
});

Cypress.Commands.add('addItemByName', (name) => {
  cy.contains('.inventory_item', name).within(() => {
    cy.contains('button', /add to cart/i).click();
  });
});


Cypress.Commands.add('getItemPriceByName', (name) => {
  return cy.contains('.inventory_item', name)     // scope to the product card by name
    .find('[data-test="inventory-item-price"]')  // correct CSS selector
    .invoke('text')                              
    .then((t) => t.trim());
});


Cypress.Commands.add('removeItemByNameOnInventory', (name) => {
  cy.contains('.inventory_item', name).within(() => {
    cy.contains('button', /remove/i).click({ force: true });
  });
});

Cypress.Commands.add('goToCart', () => {
  cy.get('.shopping_cart_link').click();
  cy.url().should('include', '/cart.html');
});

Cypress.Commands.add('startCheckout', () => {
  cy.get('[data-test="checkout"]').click();
  cy.url().should('include', '/checkout-step-one.html');
});


Cypress.Commands.add('resetBrowserState', () => {
  cy.clearAllCookies();
  cy.clearAllLocalStorage();
  cy.clearAllSessionStorage();
});

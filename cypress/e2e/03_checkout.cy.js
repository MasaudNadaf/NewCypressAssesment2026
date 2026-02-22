describe('Checkout Module', () => {
  const ITEM1 = 'Sauce Labs Backpack';
  let price1, tax1, exTotal
  beforeEach(() => {
    cy.fixture('users').then(u => {
      cy.uiLogin(u.standard_user.username, u.standard_user.password);
    });
    cy.assertOnInventory();
    cy.addItemByName(ITEM1);

    cy.getItemPriceByName('Sauce Labs Backpack').then((price) => {
      price1 = price
    });
    cy.goToCart();
    cy.startCheckout();
  });

  it('CHK_001 - Happy path checkout completes order', () => {
    cy.fixture('checkout').then(c => {
      cy.get('[data-test="firstName"]').type(c.valid.firstName);
      cy.get('[data-test="lastName"]').type(c.valid.lastName);
      cy.get('[data-test="postalCode"]').type(c.valid.zip);
      cy.get('[data-test="continue"]').click();
      cy.get('[data-test="finish"]').click();
      cy.get('.complete-header').should('be.visible');
    });
  });

  it('CHK_002 - First name required validation', () => {
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('be.visible');
  });

  it('CHK_003 - Last name required validation', () => {
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('be.visible');
  });

  it('CHK_004 - Zip required validation', () => {
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('be.visible');
  });

  it('CHK_005 - Cancel returns to cart', () => {
    cy.get('[data-test="cancel"]').click();
    cy.url().should('include', '/cart.html');
  });

  it('CHK_006 - E2E checkout flow with amount validation', () => {
    cy.fixture('checkout').then(c => {
      cy.get('[data-test="firstName"]').type(c.valid.firstName);
      cy.get('[data-test="lastName"]').type(c.valid.lastName);
      cy.get('[data-test="postalCode"]').type(c.valid.zip);
      cy.get('[data-test="continue"]').click();
    })
    cy.get('[data-test="inventory-item-name"]').contains(ITEM1)
    cy.get('[data-test="inventory-item-price"]').contains(price1)
    cy.get('[data-test="payment-info-label"]').should('be.visible')
    cy.get('[data-test="payment-info-value"]').should('be.visible')

    cy.get('[data-test="shipping-info-label"]').should('be.visible')
    cy.get('[data-test="shipping-info-value"]').should('be.visible')

    cy.get('[data-test="total-info-label"]').should('be.visible')
    cy.get('[data-test="subtotal-label"]').should('be.visible')
    cy.get('[data-test="subtotal-label"]').contains(price1)

    const toNumber = (s) => parseFloat(s.replace(/[^0-9.]/g, ''));

    cy.get('[data-test="tax-label"]')
      .should('be.visible')
      .invoke('text')
      .then((taxText) => {
        const tax1 = toNumber(taxText);
        cy.wrap(tax1).as('tax1');
        const price=toNumber(price1)

         cy.get('@tax1').then((tax1) => {
      cy.log(`Tax is: ${tax1}`);
      expect(tax1).to.be.greaterThan(0);
      let exTotal = price+tax1
      cy.log(exTotal)

      cy.get('[data-test="total-label"]')
        .should('be.visible')
        .invoke('text')
        .then((totalText) => {

          const total = toNumber(totalText);

          expect(total).to.eq(exTotal);
        });
    });
      });

  });
});

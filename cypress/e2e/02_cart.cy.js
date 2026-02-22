describe('Cart Module (Inventory + Cart)', () => {
  const ITEM1 = 'Sauce Labs Backpack';
  const ITEM2 = 'Sauce Labs Bike Light';
  const ITEM3 = 'Sauce Labs Bolt T-Shirt';
  const ITEM4 = 'Sauce Labs Fleece Jacket';
  const ITEM5 = 'Sauce Labs Onesie';
  const ITEM6 = 'Test.allTheThings() T-Shirt (Red)';

  beforeEach(() => {
    cy.fixture('users').then(u => {
      cy.uiLogin(u.standard_user.username, u.standard_user.password);
    });
    cy.assertOnInventory();
  });

  it('CRT_001 - Add 1 item updates cart badge to 1', () => {
    cy.addItemByName(ITEM1);
    cy.get('.shopping_cart_badge').should('have.text', '1');
  });

  it('CRT_002 - Remove item from inventory updates badge', () => {
    cy.addItemByName(ITEM1);
    cy.removeItemByNameOnInventory(ITEM1);
    cy.get('.shopping_cart_badge').should('not.exist');
  });

  it('CRT_003 - Add multiple items badge count matches', () => {
    cy.addItemByName(ITEM1);
    cy.addItemByName(ITEM2);
    cy.get('.shopping_cart_badge').should('have.text', '2');
  });


  it('CRT_004 - Cart page lists added items', () => {
    cy.addItemByName(ITEM1);
    cy.goToCart();
    cy.contains('.inventory_item_name', ITEM1).should('be.visible');
  });

  it('CRT_005 - Remove item from cart page removes row', () => {
    cy.addItemByName(ITEM1);
    cy.goToCart();
    cy.contains('button', /remove/i).click();
    cy.get('.cart_item').should('not.exist');
  });

  it('CRT_006 - Continue shopping returns to inventory', () => {
    cy.goToCart();
    cy.get('[data-test="continue-shopping"]').click();
    cy.assertOnInventory();
  });


  const ITEMS = [ITEM1, ITEM2, ITEM3, ITEM4, ITEM5, ITEM6];

  it('CRT_007 - Add All items badge count matches', () => {
    ITEMS.forEach((item) => cy.addItemByName(item));

    cy.get('.shopping_cart_badge').should('have.text', `${ITEMS.length}`);
  });

});

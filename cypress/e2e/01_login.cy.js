describe('Login Module', () => {
  beforeEach(() => cy.fixture('users').as('users'));

  it('LGN_001 - standard_user valid login', function () {
    cy.uiLogin(this.users.standard_user.username, this.users.standard_user.password);
    cy.assertOnInventory();
    cy.logout();
  });

  it('LGN_002 - locked_out_user cannot login', function () {
    cy.uiLogin(this.users.locked_out_user.username, this.users.locked_out_user.password);
    cy.get('[data-test="error"]').should('be.visible').and('contain.text', 'Epic sadface: Sorry, this user has been locked out.');
  });

  it('LGN_003 - invalid credentials show error', function () {
    cy.uiLogin(this.users.invalid_user.username, this.users.invalid_user.password);
    cy.get('[data-test="error"]').should('contain.text',"Epic sadface: Username and password do not match any user in this service");
  });

  it('LGN_004 - username blank shows validation error', function () {
    cy.uiLogin('', this.users.standard_user.password);
    cy.get('[data-test="error"]').should('contain.text',"Epic sadface: Username is required");
    
  });

  it('LGN_005 - password blank shows validation error', function () {
    cy.uiLogin(this.users.standard_user.username, ''); 
    cy.get('[data-test="error"]').should('contain.text',"Epic sadface: Password is required");
  });

  it('LGN_006 - verify logout Functionality', function () {
    cy.uiLogin(this.users.standard_user.username, this.users.standard_user.password);
    cy.assertOnInventory();
    cy.logout();
  });
});

describe('Persona Scenarios', () => {
  const ITEM1 = 'Sauce Labs Backpack';
  const ITEM2 = 'Sauce Labs Bike Light';

  beforeEach(() => cy.fixture('users').as('users'));

  it('PRB_001 - problem_user remove is not effective (defect validation)', function () {
    cy.uiLogin(this.users.problem_user.username, this.users.problem_user.password);
    cy.assertOnInventory();
    cy.addItemByName(ITEM1);
    cy.removeItemByNameOnInventory(ITEM1);
    cy.goToCart();
    cy.contains('.inventory_item_name', ITEM1).should('be.visible');
  });

  it('PRB_002 - problem_user last name field issue in checkout (defect validation)', function () {
    cy.uiLogin(this.users.problem_user.username, this.users.problem_user.password);
    cy.assertOnInventory();
    cy.addItemByName(ITEM1);
    cy.goToCart();
    cy.startCheckout();
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="lastName"]').invoke('val').then(v => {
      expect(String(v || '')).to.not.equal('Doe');
    });
  });

  it('PERF_001 - performance_glitch_user inventory loads under 30s (log duration)', function () {
    const start = Date.now();
    cy.uiLogin(this.users.performance_glitch_user.username, this.users.performance_glitch_user.password);
    cy.get('.title', { timeout: 30000 }).should('contain.text', 'Products').then(() => {
      const ms = Date.now() - start;
      cy.log(`Inventory load duration(ms): ${ms}`);
      expect(ms).to.be.lessThan(30000);
    });
  });

  it('ERR_001 - error_user badge should reflect 2 items (fails if bug exists)', function () {
    cy.uiLogin(this.users.error_user.username, this.users.error_user.password);
    cy.assertOnInventory();
    cy.addItemByName(ITEM1);
    cy.addItemByName(ITEM2);
    cy.get('.shopping_cart_badge').should('have.text', '2');
  });

  it('ERR_002 - error_user last name should be enterable (fails if bug exists)', function () {
    cy.uiLogin(this.users.error_user.username, this.users.error_user.password);
    cy.assertOnInventory();
    cy.addItemByName(ITEM1);
    cy.goToCart();
    cy.startCheckout();
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="lastName"]').should('have.value', 'Doe');
  });
});


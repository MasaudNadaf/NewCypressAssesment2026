# SauceDemo Assignment - Cypress
saucedemo-cypress-assignment/
│
├── cypress/
│   ├── e2e/
│   │   ├── 01_login.cy.js       # Login module tests
│   │   ├── 02_cart.cy.js        # Cart module tests
│   │   ├── 03_checkout.cy.js    # Checkout module tests
│   │
│   ├── fixtures/
│   │   └── users.json           # Test users & personas
│   │
│   ├── support/
│   │   ├── commands.js          # Custom Cypress commands
│   │   └── e2e.js               # Global hooks & stability fixes
│   │
│   ├── screenshots/             # Failure screenshots
│   └── videos/                  # Execution videos
│
├── cypress.config.js
├── package.json
└── README.md


## Module-wise spec files
- `cypress/e2e/01_login.cy.js`
- `cypress/e2e/02_cart.cy.js`
- `cypress/e2e/03_checkout.cy.js`
- `cypress/e2e/04_personas.cy.js`

## Setup
```bash
git clone <YOUR_PUBLIC_REPO_URL>
cd saucedemo-cypress-assignment
npm install
```

## Run (headless)
```bash
npm test
```

## Run (headed)
```bash
npm run cy:open
exccute test on electron
```

import './commands';



beforeEach(() => {
  // Stub CORS preflight requests (CRITICAL)
  cy.intercept(
    { method: 'OPTIONS', url: '**/api/*events/submit*' },
    { statusCode: 204 }
  );

  // Stub the actual POST as well (safety)
  cy.intercept(
    { method: 'POST', url: '**/api/*events/submit*' },
    { statusCode: 200, body: {} }
  );

  // Disable service worker (extra safety)
  cy.intercept('/service-worker.js', { body: undefined });
});


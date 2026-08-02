// =======================================
// Login as Admin
// =======================================

Cypress.Commands.add('loginAsAdmin', () => {

  cy.viewport(1440, 900);

  cy.visit('https://jetski-admin.web.app/');

  cy.get('#email').should('be.visible').type('admin@lagosjetski.com');
  cy.get('#password').type('Admin@12345');

  cy.contains('button', 'Login').click();

  // Wait until dashboard loads
  cy.url({ timeout: 10000 }).should('include', '/dashboard');

});


// =======================================
// Open Members Page
// =======================================

Cypress.Commands.add('goToMembers', () => {

  cy.get('a[href="/members"]', { timeout: 10000 })
    .should('be.visible')
    .click();

  cy.url({ timeout: 10000 })
    .should('include', '/members');

});


// =======================================
// Open a Member Details Page
// =======================================

Cypress.Commands.add('openMember', (memberName) => {

  // Open Members page
  cy.goToMembers();

  // Search for member
  cy.get('input[placeholder="Search members"]', { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(memberName);

  // Wait until search result appears
  cy.contains('p', memberName, { timeout: 10000 })
    .should('be.visible')
    .closest('.border-2')
    .within(() => {

      cy.contains('View')
        .should('be.visible')
        .click();

    });

  // Verify Member Details page opened
  cy.url({ timeout: 10000 })
    .should('include', '/members/');

});

// =======================================
// Open Payments Page
// =======================================

Cypress.Commands.add('goToPayments', () => {

  cy.get('a[href="/payments"]', { timeout: 10000 })
    .should('be.visible')
    .click();

  cy.url({ timeout: 10000 })
    .should('include', '/payments');

});

// =======================================
// Open Orders Page
// =======================================

Cypress.Commands.add('goToOrders', () => {

    cy.get('a[href="/orders"]', { timeout: 10000 })
        .should('be.visible')
        .click();

    cy.url({ timeout: 10000 })
        .should('include', '/orders');

});

// =======================================
// Open Menu Page
// =======================================

Cypress.Commands.add('goToMenu', () => {

    cy.get('a[href="/menu"]', { timeout: 10000 })
        .should('be.visible')
        .click();

    cy.url({ timeout: 10000 })
        .should('include', '/menu');

});

// =======================================
// Open Booking & Event Page
// =======================================

Cypress.Commands.add('goToBookings', () => {

    cy.get('a[href="/bookings"]', { timeout: 10000 })
        .should('be.visible')
        .click();

    cy.url({ timeout: 10000 })
        .should('include', '/bookings');

});

// =======================================
// Open Marketing Ads Page
// =======================================

Cypress.Commands.add('goToMarketingAds', () => {

    cy.get('a[href="/marketing"]', { timeout: 10000 })
        .should('be.visible')
        .click();

    cy.url({ timeout: 10000 })
        .should('include', '/marketing');

});

// =======================================
// Open Notifications Page
// =======================================

Cypress.Commands.add('goToNotifications', () => {

    cy.get('a[href="/notifications"]', { timeout: 10000 })
        .should('be.visible')
        .click();

    cy.url({ timeout: 10000 })
        .should('include', '/notifications');

});

// =======================================
// Open Settings Page
// =======================================

Cypress.Commands.add('goToSettings', () => {

    cy.get('a[href="/setting"]', { timeout: 10000 })
        .should('be.visible')
        .click();

    cy.url({ timeout: 10000 })
        .should('include', '/setting');

});
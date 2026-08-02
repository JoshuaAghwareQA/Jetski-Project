describe('Employee Login', () => {

  // Runs before each test in this describe block
  beforeEach(() => {
    cy.visit('https://jetski-admin.web.app/');
  });

  it('should not login with an incorrect password', () => {

    // =========================
    // Arrange
    // =========================
    cy.get('#email').type('admin@lagosjetski.com');
    cy.get('#password').type('WrongPassword123');

    // =========================
    // Act
    // =========================
    cy.contains('button', 'Login').click();

    // =========================
    // Assert
    // =========================
    cy.url().should('eq', 'https://jetski-admin.web.app/');

  });

  it('should redirect the employee to the default Admin Dashboard screen after successful login', () => {

    // =========================
    // Arrange
    // =========================
    cy.get('#email').type('admin@lagosjetski.com');
    cy.get('#password').type('Admin@12345');

    // =========================
    // Act
    // =========================
    cy.contains('button', 'Login').click();

    // =========================
    // Assert
    // =========================
    cy.url().should('include', 'https://jetski-admin.web.app/dashboard');

  });

});

describe('Left Side Navigation Menu', () => {

  beforeEach(() => {

    cy.viewport(1440,900);

    cy.visit('https://jetski-admin.web.app/');

    // Log in before each test in this suite
    cy.get('#email').type('admin@lagosjetski.com');
    cy.get('#password').type('Admin@12345');
    cy.contains('button', 'Login').click();

    cy.url().should('include', 'https://jetski-admin.web.app/dashboard');
  });

  it('should display all the features/screens the employee has access to in the left side menu', () => {

    // =========================
    // Arrange
    // Employee is already logged in
    // =========================

    // =========================
    // Act
    // No action required
    // =========================

    // =========================
    // Assert
    // =========================
     cy.get('a[href="/dashboard"]')
    .and('contain', 'Dashboard');

  cy.get('a[href="/members"]')
    .and('contain', 'Members');

  cy.get('a[href="/payments"]')
    .and('contain', 'Payment');

  cy.get('a[href="/orders"]')
    .and('contain', 'Orders');

  cy.get('a[href="/menu"]')
    .and('contain', 'Menu');

  cy.get('a[href="/bookings"]')
    .and('contain', 'Bookings & events');

  cy.get('a[href="/marketing"]')
    .and('contain', 'Marketing Ads');

  cy.get('a[href="/tickets"]')
    .and('contain', 'Tickets');

  cy.get('a[href="/access"]')
    .and('contain', 'Access');

  cy.contains('span', 'Notifications');

  cy.contains('span', 'Settings');

  cy.contains('p', 'Logout');

  });

  it('should display the Jetski Members, Pending Orders, and Upcoming Events summary cards on the dashboard', () => {

  // =========================
  // Arrange
  // =========================
  // Employee is already logged in via beforeEach()

  // =========================
  // Act
  // =========================
  // No action required

  // =========================
  // Assert
  // =========================

  cy.contains('JetSki Members')
    .should('be.visible');

  cy.contains('Pending Orders')
    .should('be.visible');

  cy.contains('Upcoming Events')
    .should('be.visible');

});

});
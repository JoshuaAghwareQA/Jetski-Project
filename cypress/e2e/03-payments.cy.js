describe('Payments Page', () => {

    beforeEach(() => {

        cy.loginAsAdmin();
        cy.goToPayments();

    });

    it('TC01 - should display the default Payment screen with all required elements', () => {

    // Verify URL
    cy.url().should('include', '/payments');

    // Verify page heading
    cy.contains('Payments')
        .should('be.visible');

    cy.contains('View all Payments made from the JetSki mobile app')
        .should('be.visible');

    // Verify Search field
    cy.get('input[placeholder="Search customer"]')
        .should('be.visible');

    // Verify Sort button
    cy.contains('button', 'Sort')
        .should('be.visible')
        .and('be.enabled');

    // Verify Filter button
    cy.contains('button', 'Filter')
        .should('be.visible')
        .and('be.enabled');

    // Verify payment list column headers
    cy.contains('Date/Time').should('be.visible');
    cy.contains('Type').should('be.visible');
    cy.contains('Receipt No').should('be.visible');
    cy.contains('Order No').should('be.visible');
    cy.contains('Amount').should('be.visible');
    cy.contains('Customer').should('be.visible');
    cy.contains('Items').should('be.visible');

    // Verify pagination
    cy.get('button')
        .contains('1')
        .scrollIntoView()
        .should('be.visible');

      });

    it('TC02 - should display the Filter dropdown with available filter options', () => {

    // Open Filter dropdown
    cy.contains('button', 'Filter')
        .should('be.visible')
        .click();

    // Verify filter options
    cy.contains('FUNDING').should('be.visible');
    cy.contains('ORDER PAYMENT').should('be.visible');

    // Verify action buttons
    cy.contains('button', 'Confirm')
        .should('be.visible');

    cy.contains('button', 'Close')
        .should('be.visible');

    });

    it('TC03 - should display the Sort dropdown with all available sorting options', () => {

    // Open Sort dropdown
    cy.contains('button', 'Sort')
        .should('be.visible')
        .click();

    // Verify Payment Date sort options
    cy.contains('Payment Date (Ascending)')
        .should('be.visible');

    cy.contains('Payment Date (Descending)')
        .should('be.visible');

    // Verify Order Number sort options
    cy.contains('Order Number (Ascending)')
        .should('be.visible');

    cy.contains('Order Number (Descending)')
        .should('be.visible');

    // Verify Receipt Number sort options
    cy.contains('Receipt Number (Ascending)')
        .should('be.visible');

    cy.contains('Receipt Number (Descending)')
        .should('be.visible');

    // Verify Customer sort options
    cy.contains('Customer (A–Z)')
        .should('be.visible');

    cy.contains('Customer (Z–A)')
        .should('be.visible');

    });

    it('TC04 - should search and display matching payment records for a valid customer', () => {

    // Enter a valid customer name
    cy.get('input[placeholder="Search customer"]')
        .should('be.visible')
        .clear()
        .type('Ayo Bamgboye');

    // Verify matching result is displayed
    cy.contains('Ayo Bamgboye')
        .should('be.visible');

    });

    it('TC05 - should display a "No result available" message when searching for an unknown customer', () => {

    // Enter an invalid customer name
    cy.get('input[placeholder="Search customer"]')
        .should('be.visible')
        .clear()
        .type('Kujere');

    // Verify no result message is displayed
    cy.contains('No Result Available')
        .should('be.visible');

    });

    it('TC06 - should navigate to the Payment Details page when a payment record is selected', () => {

    // Click the first Meal Order payment
    cy.contains('Meal Order')
        .first()
        .click();

    // Verify navigation to Payment Details page
    cy.url()
        .should('match', /\/payments\/.+/);

    cy.contains('Payment Details')
    .should('be.visible');

    });

    it('TC07 - should display all required information on the Payment Details page', () => {

    // Open the first Meal Order payment
    cy.contains('Meal Order')
        .first()
        .click();

    // Verify Payment Details page
    cy.url()
        .should('match', /\/payments\/.+/);

    // Top section
    cy.contains('Back').should('be.visible');
    cy.contains('Payment Actions').should('be.visible');
    cy.contains('Date/Time').should('be.visible');
    cy.contains('Payment Amount').should('be.visible');
    cy.contains('Receipt No').should('be.visible');

    // Customer Information
    cy.contains('Customer Full Name').should('be.visible');
    cy.contains('Type').should('be.visible');
    cy.contains('Order No').should('be.visible');

    // Scroll to Order Items section
    cy.contains('Order Items')
        .scrollIntoView()
        .should('be.visible');

    cy.contains('Quantity').should('be.visible');
    cy.contains('Item').should('be.visible');
    cy.contains('Price').should('be.visible');

    // Scroll to Other Payments section
    cy.contains('Other Payments')
        .scrollIntoView()
        .should('be.visible');

    cy.contains('Amount Paid').should('be.visible');

    });

    it('TC08 - should display the Payment Action dropdown with the available options', () => {

    // Open the first Meal Order payment
    cy.contains('Meal Order')
        .first()
        .click();

    // Verify Payment Details page
    cy.url()
        .should('match', /\/payments\/.+/);

    // Open Payment Action dropdown
    cy.contains('Payment Actions')
        .scrollIntoView()
        .should('be.visible')
        .click();

    // Verify dropdown options
    cy.contains('Refund Customer')
        .should('be.visible');

    cy.contains('Generate Statement')
        .should('be.visible');

    });

    it('TC09 - should display the Refund Customer modal with all required details', () => {

    // Open the first Meal Order payment
    cy.contains('Meal Order')
        .first()
        .click();

    // Open Payment Action dropdown
    cy.contains('Payment Action')
        .click();

    // Select Refund Customer
    cy.contains('Refund Customer')
        .click();

    // Verify refund confirmation message
    cy.contains('Are you sure you want to refund')
        .should('be.visible')
        .and('contain.text', '₦');

    // Verify Confirm button
    cy.contains('Confirm')
        .should('be.visible');

    // Verify Cancel button
    cy.contains('Cancel')
        .should('be.visible');

    // Verify Close (X) button
    cy.get('button[data-slot="dialog-close"]')
      .should('be.visible');

    });

    it('TC010 - should display all required information on the Wallet Funding details page', () => {

    // Open the first Wallet Funding payment
    cy.contains('Wallet Funding')
        .first()
        .click();

    // Verify Wallet Funding Details page
    cy.url()
        .should('match', /\/payments\/.+/);

    // Top section
    cy.contains('Back')
        .should('be.visible');

    cy.contains('Payment Actions')
        .should('be.visible');

    cy.contains('Date/Time')
        .should('be.visible');

    cy.contains('Payment Amount')
        .should('be.visible');

    // Payment Information
    cy.contains('Type')
        .should('be.visible');

    cy.contains('Customer Full Name')
        .should('be.visible');

    // Scroll to Sender Information
    cy.contains('Sender Name')
        .scrollIntoView()
        .should('be.visible');

    cy.contains('Bank Name')
        .should('be.visible');

    cy.contains('Account Number')
        .should('be.visible');

    });

    it('TC011 - should display the Payment Action dropdown with the Generate Payment Statement option for Wallet Funding', () => {

    // Open the first Wallet Funding payment
    cy.contains('Wallet Funding')
        .first()
        .click();

    // Verify Wallet Funding Details page
    cy.url()
        .should('match', /\/payments\/.+/);

    // Open Payment Action dropdown
    cy.contains('Payment Actions')
        .scrollIntoView()
        .should('be.visible')
        .click();

    // Verify Generate Payment Statement option is displayed
    cy.contains('Generate Statement')
        .should('be.visible');

    });

})
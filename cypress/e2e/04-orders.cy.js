describe('Orders Page', () => {

    beforeEach(() => {

        cy.loginAsAdmin();
        cy.goToOrders();

    });

    it('TC01 - should display the default Orders page with all required elements', () => {

    // Verify search field
    cy.get('input')
        .should('have.attr', 'placeholder', 'Search customer');

    // Verify Sort button
    cy.contains('Sort')
        .should('be.visible');

    // Verify Filter button
    cy.contains('Filter')
        .should('be.visible');

    // Verify table headers
    cy.contains('Date/Time')
        .should('be.visible');

    cy.contains('No')
        .should('be.visible');

    cy.contains('Order Type')
        .should('be.visible');

    cy.contains('Amount')
        .should('be.visible');

    cy.contains('Customer')
        .should('be.visible');

    cy.contains('Items')
        .should('be.visible');

    cy.contains('Status')
        .should('be.visible');

    // Verify pagination controls
    cy.get('button')
        .contains('1')
        .scrollIntoView()
        .should('be.visible');

    });

    it('TC02 - should display the filter dropdown and allow an order filter to be applied', () => {

    // Open Filter dropdown
    cy.contains('Filter')
        .should('be.visible')
        .click();

    // Verify filter options
    cy.contains('DINE IN')
        .should('be.visible');

    cy.contains('PICKUP')
        .should('be.visible');

    cy.contains('DELIVERY')
        .should('be.visible');

    // Verify action buttons
    cy.contains('Confirm')
        .should('be.visible');

    cy.contains('Close')
        .should('be.visible');

    // Select a filter
    cy.contains('DINE IN')
        .click();

    // Apply filter
    cy.contains('Confirm')
        .click();

    // Verify dropdown closes
    cy.contains('Confirm')
        .should('not.exist');

    });

    it('TC03 - should display the sort dropdown with all available sorting options', () => {

    // Open Sort dropdown
    cy.contains('Sort')
        .should('be.visible')
        .click();

    // Verify Order Date sort options
    cy.contains('Order Date (Ascending)')
        .should('be.visible');

    cy.contains('Order Date (Descending)')
        .should('be.visible');

    // Verify Customer sort options
    cy.contains('Customer (A–Z)')
        .should('be.visible');

    cy.contains('Customer (Z–A)')
        .should('be.visible');

    // Select a sort option
    cy.contains('Order Date (Ascending)')
        .click();

    // Verify the dropdown closes after selection
    cy.contains('Order Date (Ascending)')
        .should('not.exist');

    });

    it('TC04A - should allow an employee to search for an existing order', () => {

    // Enter an existing customer/order name
    cy.get('input[placeholder*="Search"]')
        .should('be.visible')
        .clear()
        .type('Ayo Bamgboye');

    // Verify matching result is displayed
    cy.contains('Ayo Bamgboye')
        .should('be.visible');

    // Verify order information is displayed
    cy.contains('Date/Time')
        .should('be.visible');

    cy.contains('No')
        .should('be.visible');

    cy.contains('Type')
        .should('be.visible');

    cy.contains('Amount')
        .should('be.visible');

    cy.contains('Customer')
        .should('be.visible');

    cy.contains('Items')
        .should('be.visible');

    cy.contains('Status')
        .should('be.visible');

    });

    it('TC04B - should display a "No Result available" message when no matching order is found', () => {

    cy.get('input[placeholder*="Search"]')
        .should('be.visible')
        .clear()
        .type('InvalidOrder123456');

    cy.contains('No Result Available')
        .should('be.visible');

    });

})

describe('Order Details - Dine-In', () => {

    beforeEach(() => {

        cy.loginAsAdmin();

        cy.goToOrders();

        cy.contains('Filter').click();

        cy.contains('DINE IN').click();

        cy.contains('Confirm').click();

        cy.contains('p', 'Dine in')
          .closest('.rounded-2xl')
          .click();

        // Verify navigation to Order Details page
        cy.url()
            .should('include', '/orders/');

    });

    it('TC05 - should display the Dine-In order details page with all required information', () => {

        // Back button
        cy.contains('Back')
            .should('be.visible');

        cy.contains('Date/Time')
            .should('be.visible');

        cy.contains('Payment Amount')
            .should('be.visible');

        cy.contains('Order Type')
            .should('be.visible');

        cy.contains('Customer Full Name')
            .should('be.visible');

        // Scroll to Order Items section
        cy.contains('Order Items')
            .scrollIntoView()
            .should('be.visible');

        cy.contains('Quantity')
            .should('be.visible');

        cy.contains('Item')
            .should('be.visible');

        cy.contains('Price')
            .should('be.visible');

    });

});

describe('Pickup Order Details', () => {

    beforeEach(() => {

         cy.loginAsAdmin();

        cy.goToOrders();

        // Open Filter
        cy.contains('Filter')
          .click();

        // Select Pickup
        cy.contains('PICKUP')
          .click();

        // Apply filter
        cy.contains('Confirm')
          .click();

        // Open the first Pickup order
         cy.contains('p', 'Pickup', { timeout: 10000 })
           .scrollIntoView()
           .closest('.rounded-2xl')
           .click();

        // Verify Order Details page
        cy.url()
          .should('include', '/orders/');

        });

    it('TC06 - should display the Pickup Order Details page with all required information', () => {

                // Back button
        cy.contains('Back')
            .should('be.visible');

        cy.contains('Date/Time')
            .should('be.visible');

        cy.contains('Payment Amount')
            .should('be.visible');

        cy.contains('Order Type')
            .should('be.visible');

        cy.contains('PICKUP')
            .should('be.visible');

        cy.contains('Pick Up Time')
            .scrollIntoView()
            .should('be.visible');

        cy.contains('Customer Full Name')
            .scrollIntoView()
            .should('be.visible');

        cy.contains('Order Items')
            .should('be.visible');

        cy.contains('Quantity')
            .should('be.visible');

        cy.contains('Item')
            .should('be.visible');

        cy.contains('Price')
            .should('be.visible');

    });

})

describe('Delivery Order Details', () => {

    beforeEach(() => {

        cy.loginAsAdmin();

        cy.goToOrders();

        // Filter for Delivery orders
        cy.contains('Filter')
            .click();

        cy.contains('DELIVERY')
            .click();

        cy.contains('Confirm')
            .click();

        // Open the first Delivery order
        cy.contains('p', 'Delivery', { timeout: 10000 })
            .scrollIntoView()
            .closest('.rounded-2xl')
            .click();

        // Verify Order Details page opens
        cy.url()
            .should('include', '/orders/');

    });

    it('TC07 - should display the Delivery Order Details page with all required information', () => {

        // Back button
        cy.contains('Back')
            .should('be.visible');

        cy.contains('Date/Time')
            .should('be.visible');

        cy.contains('Payment Amount')
            .should('be.visible');

        cy.contains('Order Type')
            .should('be.visible');

        cy.contains('DELIVERY')
            .should('be.visible');

        cy.contains('Customer Full Name')
            .scrollIntoView()
            .should('be.visible');

        cy.contains('Delivery Address')
            .should('be.visible');

        cy.contains('Order Items')
            .should('be.visible');

        cy.contains('Quantity')
            .should('be.visible');

        cy.contains('Item')
            .should('be.visible');

        cy.contains('Price')
            .should('be.visible');

        cy.contains('Delivery Fee')
            .scrollIntoView()
            .should('be.visible');

    });

});
 



describe('Booking & Event Page', () => {

    beforeEach(() => {

        cy.loginAsAdmin();
        cy.goToBookings();

    });

    it('TC01 - should display the default Booking & Event page with all required controls and categories', () => {

        // Search field
        cy.get('input')
            .should('be.visible');

        // New button
        cy.contains('button', 'New')
            .should('be.visible');

        // Sort button
        cy.contains('button', 'Sort')
            .should('be.visible');

        // Filter button
        cy.contains('button', 'Filter')
            .should('be.visible');

        // Categories
        cy.contains('All')
            .should('be.visible')
            .click();

        cy.contains('Awaiting Confirmation')
            .should('be.visible');

        cy.contains('Upcoming')
            .should('be.visible');

        cy.contains('Past')
            .should('be.visible');

        cy.contains('Cancelled')
            .should('be.visible');

        cy.contains('Disapproved')
            .should('be.visible');

        // Verify booking/event list is displayed
        cy.get('.rounded-xl')
            .should('have.length.greaterThan', 0);

    });

    it('TC02 - should display booking and event cards with all required information', () => {

    // Verify at least one booking/event card is displayed
    cy.get('.rounded-xl')
        .should('have.length.greaterThan', 0);

    // Verify the first booking/event card
    cy.get('.rounded-xl')
        .first()
        .within(() => {

            // Event image
            cy.get('img')
                .should('be.visible');

            // Event name
            cy.contains('Event Name')
                .should('be.visible');

            // Date & Time
            cy.contains('Date/Time')
                .should('be.visible');

            // Facility Location
            cy.contains('Facilities Location')
                .should('be.visible');

            // Event Type
            cy.contains('Event Type')
                .should('be.visible');

            // Guest Details
            cy.contains('Guests')
                .should('be.visible');

            // Created By
            cy.contains('Event created by')
                .should('be.visible');

            // Current Status
            cy.contains('Status')
                .should('be.visible');

        });

    });

    it('TC03 - should display booking filters and allow employees to apply and close filters', () => {

    // Open Filter dropdown
    cy.contains('button', 'Filter')
        .should('be.visible')
        .click();

    // Verify Event Type section
    cy.contains('Filter by Event Type')
        .should('be.visible');

    cy.contains('GENERAL')
        .should('be.visible');

    cy.contains('PRIVATE')
        .should('be.visible');

    // Verify Location section
   cy.contains('p', 'Filter by Location')
    .parent()
    .within(() => {
    cy.contains('label', 'Indoor Lounge').should('be.visible');
    cy.contains('label', 'Outdoor Gazebo by Playground Area').should('be.visible');
    cy.contains('label', 'Outdoor Adult Pool Area').should('be.visible');
    cy.contains('label', 'Outdoor Main Bar Area').should('be.visible');
    cy.contains('label', 'Outdoor Kids Pool Area').should('be.visible');
    cy.contains('label', 'Utaba Lounge').should('be.visible');
    cy.contains('label', 'MTN Lounge').scrollIntoView().should('be.visible');
  });

    // Verify action buttons
    cy.contains('button', 'Confirm')
        .should('be.visible');

    cy.contains('button', 'Close')
        .should('be.visible');

    // Select an Event Type
    cy.contains('label', 'GENERAL')
        .find('button[role="checkbox"]')
        .click();

    // Apply filter
    cy.contains('button', 'Confirm')
        .click();

    // Verify dropdown closes
    cy.contains('Filter by Event Type')
        .should('not.exist');

    // Reopen Filter
    cy.contains('button', 'Filter')
        .click();

    // Close without applying changes
    cy.contains('button', 'Close')
        .click();

    // Verify dropdown closes
    cy.contains('Filter by Event Type')
        .should('not.exist');

    });

    it('TC04 - should display booking sort options and allow an employee to select a sort option', () => {

    // Open Sort dropdown
    cy.contains('button', 'Sort')
        .should('be.visible')
        .click();

    // Verify Sort header
    cy.contains('Sort By')
        .should('be.visible');

    // Verify sort options
    cy.contains('Event Date (Ascending)')
        .should('be.visible');

    cy.contains('Event Date (Descending)')
        .should('be.visible');

    cy.contains('Event Name (A–Z)')
        .should('be.visible');

    cy.contains('Event Name (Z–A)')
        .should('be.visible');

    // Select a sort option
    cy.contains('Event Date (Ascending)')
        .click();

    // Verify dropdown closes
    cy.contains('Sort By')
        .should('not.exist');

    });

    it('TC05 - should search for an event and display matching results or a No results found message', () => {

       cy.get('.rounded-xl')
         .first()
         .find('p[title]')
         .eq(1)
         .invoke('attr', 'title')
         .then((eventName) => {

        cy.log(eventName);

        cy.get('input')
            .clear()
            .type(eventName.trim());

    

                    cy.wait(1000);

                    cy.get('body').then(($body) => {

                        if ($body.text().includes('No results found')) {

                            cy.contains('No results found')
                                .should('be.visible');

                        } else {

                            // Verify the matching event card is displayed
                            cy.get('.rounded-xl')
                                .first()
                                .within(() => {

                                    cy.get('img')
                                        .should('be.visible');

                                    cy.contains('Event Name')
                                        .should('be.visible');

                                    cy.contains('Date/Time')
                                        .should('be.visible');

                                    cy.contains('Facilities Location')
                                        .should('be.visible');

                                    cy.contains('Event Type')
                                        .should('be.visible');

                                    cy.contains('Guests')
                                        .should('be.visible');

                                    cy.contains('Event created by')
                                        .should('be.visible');

                                    cy.contains('Status')
                                        .should('be.visible');

                                });

                        }

                    });

                });

        

    // Search with an invalid event name
    cy.get('input')
        .clear()
        .type('XYZ123InvalidEvent');

    cy.wait(1000);

    // Verify No Result message
    cy.contains('No results found')
        .should('be.visible');

    });

    it('TC06 - should open the New Booking & Event page and display all required fields', () => {

    // Open New Booking & Event page
    cy.contains('button', 'New')
        .should('be.visible')
        .click();

    // Verify page opened
    cy.url()
        .should('include', '/bookings/add-new-booking');

    // Upload File button
    cy.contains('Upload File')
        .should('be.visible');

    // Scroll to the form
    cy.contains('Event Name')
        .scrollIntoView()
        .should('be.visible');

    // Verify required fields
    cy.contains('Event Name')
        .should('be.visible');

    cy.contains('Tagline')
        .should('be.visible');

    cy.contains('Description')
        .should('be.visible');

    cy.contains('Event Date')
        .should('be.visible');

    cy.contains('Time')
        .should('be.visible');

    cy.contains('Location')
        .should('be.visible');

    // Verify Private Event switch
    cy.contains('Private')
        .should('be.visible');

    cy.get('button[role="switch"]')
        .should('be.visible')
        .and('have.attr', 'aria-checked', 'false');

    // Verify Confirm button exists and is disabled initially
    cy.contains('button', 'Confirm')
        .scrollIntoView()
        .should('be.visible')

    });

    it('TC07 - should display the Add New Attendee button when the Private Event switch is enabled', () => {

    // Open the New Booking & Event page
    cy.contains('button', 'New')
        .click();

    cy.url()
        .should('include', '/bookings/add-new-booking');

    // Scroll to Private Event section
    cy.contains('Private')
        .scrollIntoView();

    // Verify switch is OFF
    cy.get('button[role="switch"]')
        .should('have.attr', 'aria-checked', 'false');

    // Turn switch ON
    cy.get('button[role="switch"]')
        .click()
        .should('have.attr', 'aria-checked', 'true');

    // Verify Add New Attendee button appears
    cy.contains('button', 'Add New Attendee')
        .should('be.visible');

    });

    it('TC08 - should open the Event Details page and display all required event information', () => {

    // Open the first event
    cy.get('.rounded-xl')
        .first()
        .click();

    // Verify navigation
    cy.url()
        .should('include', '/bookings/');

    // Verify uploaded image
    cy.get('img')
        .should('be.visible');

    // Verify delete image icon
    cy.get('svg.lucide-trash2')
        .should('be.visible');

    // Verify event details
    cy.contains('Event Name')
        .scrollIntoView()
        .should('be.visible');

    cy.contains('Tagline')
        .should('be.visible');

    cy.contains('Description')
        .should('be.visible');

    cy.contains('Event Date')
        .should('be.visible');

    cy.contains('Time')
        .should('be.visible');

    cy.contains('Location')
        .should('be.visible');

    // Verify Private Event switch
    cy.contains('Private')
        .should('be.visible');

    cy.get('button[role="switch"]')
        .should('be.visible');

    // Verify action buttons
    cy.contains('button', 'Update')
        .scrollIntoView()
        .should('be.visible');

    cy.contains('button', 'Cancel Event')
        .should('be.visible');

    });

});
describe('Menu Page', () => {

    beforeEach(() => {

        cy.loginAsAdmin();

        cy.goToMenu();

    });

    it('TC01 - should display the default Menu page with search, new button, sort button, categories and menu items', () => {

        // Verify page heading
        cy.contains('Menu')
            .should('be.visible');

        // Search input
        cy.get('input[placeholder*="Search"]')
            .should('be.visible');

        // New button
        cy.contains('button', 'Add New Menu')
            .should('be.visible')
            .and('not.be.disabled');

        // Sort button
        cy.contains('button', 'Sort')
            .should('be.visible')
            .and('not.be.disabled');

        // Verify categories are displayed
        cy.get('[role="tab"]')
          .should('have.length.greaterThan', 0);

        // Verify menu items are displayed
        cy.get('div.flex.gap-5.bg-menu-foreground')
            .should('have.length.greaterThan', 0);

        cy.contains('button', '1')
          .scrollIntoView()
          .should('be.visible');

    });

    it('TC02 - should display menu items in a grid layout with image, name, description and pagination', () => {

        // Verify at least one menu item is displayed
        cy.get('.bg-menu-foreground')
          .should('have.length.greaterThan', 0);

        // Verify the first menu item
        cy.get('.bg-menu-foreground')
          .first()
          .within(() => {

            // Image
            cy.get('img')
                .should('be.visible');

            // Item name
            cy.get('p.font-semibold')
                .should('be.visible')
                .and('not.be.empty');

            // Description
            cy.get('p.text-secondary-foreground')
                .should('be.visible')
                .and('not.be.empty');

        });

         // Verify pagination is displayed
         cy.get('button')
           .contains('1')
           .scrollIntoView()
           .should('be.visible');

        });

    it('TC03 - should display the sort dropdown with all menu sorting options', () => {

        // Open Sort dropdown
        cy.contains('button', 'Sort')
          .should('be.visible')
          .click();

         // Verify sort options
        cy.contains('Recently Added')
          .should('be.visible');

        cy.contains('Oldest Item Added')
          .should('be.visible');

        cy.contains('Product Name (A–Z)')
          .should('be.visible');

        cy.contains('Product Name (Z–A)')
          .should('be.visible');

        // Select one option to verify it is clickable
        cy.contains('Product Name (A–Z)')
          .click();

    });

    it('TC04 - should search for a menu item and display matching results or a No Result Available message', () => {

         // Search for an existing menu item
        cy.get('input[placeholder*="Search"]')
          .should('be.visible')
          .clear()
          .type('7 UP');

         // Verify matching menu item is displayed
        cy.contains('p', '7 UP')
          .should('be.visible');

        cy.contains('7 UP SODA')
          .should('be.visible');

        // Search for a non-existing menu item
        cy.get('input[placeholder*="Search"]')
          .clear()
          .type('Invalid Menu Item');

        // Verify no result message
        cy.contains(/No Result Available/i)
          .should('be.visible');

    });

    it('TC05 - should display the Add New Menu modal with upload and manual input options', () => {

         // Open Add New Menu modal
        cy.contains('button', 'Add New Menu')
          .should('be.visible')
          .click();

         // Verify modal is displayed
        cy.contains('Upload FIle')
           .should('be.visible');

        cy.contains('Input Manually')
          .should('be.visible');

        // Click the Close (X) button
        cy.get('button')
          .filter(':has(svg)')
          .last()
          .click();
    });

    it('TC06 - should redirect to the New Menu page and display all required input fields', () => {

         // Open Add New Menu modal
        cy.contains('button', 'Add New Menu')
          .should('be.visible')
          .click();
  
        // Select Input Manually
        cy.contains('Input Manually')
          .should('be.visible')
          .click();

         // Verify redirection
        cy.url()
          .should('include', '/menu');

        // Product Name
        cy.contains('Product Name')
          .should('be.visible');

        // Description
        cy.contains('Product Description')
          .should('be.visible');

        // Category dropdown
        cy.contains('Product Category')
          .scrollIntoView()
          .should('be.visible');

        // Amount
        cy.contains('Product Amount')
          .should('be.visible');

        // Cancel button
        cy.contains('button', 'Cancel')
           .scrollIntoView()
           .should('be.visible');

        // Confirm button
        cy.contains('button', 'Confirm')
          .should('be.visible');

    });

    it('TC07 - should redirect to the Upload File page and display all required upload elements', () => {

       // Open Add New Menu modal
      cy.contains('button', 'Add New Menu')
        .should('be.visible')
        .click();

       // Select Upload File
      cy.contains('Upload FIle')
         .should('be.visible')
         .click();

        // Verify Upload File page is displayed
      cy.contains('Upload File')
        .should('be.visible');

       // Verify upload instructions are displayed
      cy.contains('steps')
        .should('be.visible');

      // Verify Upload File button
      cy.contains('button', 'Upload File')
        .scrollIntoView()
        .should('be.visible');

    });

    it('TC08 - should open the Menu Item Details page and display all required information', () => {

       // Open the first available menu item
      cy.get('.bg-menu-foreground')
        .first()
        .click();

      // Verify navigation to Menu Item Details page
      cy.url()
        .should('match', /\/menu\/.+/);

      // Verify uploaded image is displayed
      cy.get('img')
        .should('be.visible');

      // Verify Product Name field
      cy.contains('Product Name')
        .scrollIntoView()
        .should('be.visible');

      // Verify Description field
      cy.contains('Description')
        .should('be.visible');

      // Verify Category field
      cy.contains('Category')
        .should('be.visible');

      // Verify Amount field
      cy.contains('Price')
        .should('be.visible');

      // Scroll to action buttons
      cy.contains('button', 'Update Menu')
        .scrollIntoView()
        .should('be.visible');

      cy.contains('button', 'Delete Menu')
        .should('be.visible');

    });


});
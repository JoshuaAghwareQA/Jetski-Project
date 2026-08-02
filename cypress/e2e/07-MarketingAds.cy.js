describe('Marketing Ads Page', () => {

    beforeEach(() => {

        cy.loginAsAdmin();
        cy.goToMarketingAds();

    });

    it('TC01 - should display the default Marketing Ads page with all required controls', () => {

        // Verify search input
        cy.get('input')
            .should('be.visible')
            .and('be.enabled');

        // Verify New Post button
        cy.contains('button', 'New')
            .should('be.visible');

        // Verify categories
        cy.contains('Marketing Ads')
            .should('be.visible');

        cy.contains('Ads Application Request')
            .should('be.visible');

        // Verify categories are clickable
        cy.contains('Marketing Ads')
            .click();

        cy.contains('Ads Application Request')
            .click();

        // Verify New Post button redirects correctly
        cy.contains('button', 'New')
            .click();

        cy.url()
            .should('include', '/marketing/add-new-ad');

    });

    it('TC02 - should display all marketing ads with their details and pagination controls', () => {

    // Open Marketing Ads category
    cy.contains('Marketing Ads')
        .should('be.visible')
        .click();

    // Verify the first marketing ad card
    cy.get('.rounded-xl')
        .first()
        .within(() => {

            // Verify ad banner
            cy.get('img, video')
                .should('be.visible');

            // Verify ad details
            cy.contains('Upload Date')
                .should('be.visible');

            cy.contains('Duration')
                .should('be.visible');

            cy.contains('Segment')
                .should('be.visible');

            cy.contains('Market Ad Status')
                .should('be.visible');

        });

    // Verify pagination controls
    cy.contains('1')
        .scrollIntoView()
        .should('be.visible');

    });

    it('TC03 - should navigate to the New Marketing Ads page and display all required controls', () => {

    // Open New Marketing Ads page
    cy.contains('button', 'New')
        .should('be.visible')
        .click();

    // Verify navigation
    cy.url()
        .should('include', '/marketing/add-new-ad');

    // Verify page heading
    cy.contains(/Create Post/i)
        .scrollIntoView()
        .should('be.visible');

    // Verify Media Type dropdown
    cy.contains(/media type/i)
        .should('be.visible');

    cy.get('button[role="combobox"]')
        .should('be.visible')
        .and('contain.text', 'Select Image or Video');

    // Verify Confirm button
    cy.contains('button', 'Confirm')
        .should('be.visible');

    });

    it('TC04 - should display all required fields when Image media type is selected', () => {

    // Open New Marketing Ads page
    cy.contains('button', 'New')
        .click();

    cy.url()
        .should('include', '/marketing/add-new-ad');

    // Select Image as media type
    cy.get('button[role="combobox"]')
        .click();

    cy.contains('[role="option"]', 'Image')
      .click();

    // Confirm media type selection
    cy.contains('button', 'Confirm')
        .click();


    // Verify Progress Bar Timeframe dropdown
    cy.contains(/Progress bar timeframe/i)
        .scrollIntoView()
        .should('be.visible');

    // Verify Duration dropdown
    cy.contains('duration')
        .should('be.visible');

    // Verify Start Date dropdown
    cy.contains('Start Date')
        .should('be.visible');

    // Verify Member Segment field
    cy.contains(/member segment/i)
        .should('be.visible');

    // Verify Optional URL field
    cy.get('input[type="url"]')
      .should('be.visible')

    cy.get('input')
        .should('exist');

    // Verify Confirm button
    cy.contains('button', 'Confirm')
        .scrollIntoView()
        .should('be.visible')
        .and('be.enabled');

    });

    it('TC05 - Should display all Ads Application Requests with their details', () => {

    cy.visit('/marketing');

    // Verify Marketing page
    cy.url().should('include', '/marketing');

    // Open Ads Application Request tab
    cy.contains('Ads Application Request')
        .should('be.visible')
        .click();

    // Verify at least one request card is displayed
    cy.get('.rounded-xl.bg-\\[\\#1c1c1e\\]')
        .should('have.length.greaterThan', 0);

    // Verify the first request card contains all required details
    cy.get('.rounded-xl.bg-\\[\\#1c1c1e\\]')
        .first()
        .within(() => {

            cy.contains('Request Date')
                .should('be.visible');

            cy.contains('Business Name')
                .should('be.visible');

            cy.contains('Request From')
                .should('be.visible');

            cy.contains('Ad Type')
                .should('be.visible');

            cy.contains('Media Type')
                .should('be.visible');

            cy.contains('Description')
                .should('be.visible');

            cy.contains('Duration')
                .should('be.visible');

            cy.contains('Status')
                .should('be.visible');

            // Verify values are populated
            cy.get('p.text-\\[12px\\]')
                .should('have.length.at.least', 8);
        });

    });

    it('Test 6: Employee should be able to view an Ads Application Request details', () => {

    cy.visit('/marketing');

    // Verify Marketing page
    cy.url()
        .should('include', '/marketing');

    // Open Ads Application Request tab
    cy.contains('Ads Application Request')
        .should('be.visible')
        .click();

    // Verify at least one request is displayed
    cy.get('.rounded-xl.bg-\\[\\#1c1c1e\\]')
        .should('have.length.greaterThan', 0);

    // Open the first request
    cy.get('.rounded-xl.bg-\\[\\#1c1c1e\\]')
        .first()
        .click();

    // Verify redirection to the request details page
    cy.url()
        .should('include', '/marketing/request/');

    // Verify page heading
    cy.contains('View Featured Ads Application')
        .should('be.visible');

    // Verify Applicant Name
    cy.contains('Applicant Name')
        .scrollIntoView()
        .should('be.visible')
        .parent()
        .find('p.text-sm')
        .should('not.be.empty');

    // Verify Applicant Business Name
    cy.contains('Applicant Business Name')
        .should('be.visible')
        .parent()
        .find('p.text-sm')
        .should('not.be.empty');

    // Verify Type of Ad
    cy.contains('Type of Ad')
        .should('be.visible')
        .parent()
        .find('p.text-sm')
        .should('not.be.empty');

    // Verify Ad Duration
    cy.contains('Ad Duration')
        .should('be.visible')
        .parent()
        .find('p.text-sm')
        .should('not.be.empty');

    // Verify Ad Description
    cy.contains('Ad Description')
        .should('be.visible')
        .parent()
        .find('p.text-sm')
        .should('not.be.empty');

    });

});
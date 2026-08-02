describe('Settings', () => {

    beforeEach(() => {
        cy.loginAsAdmin();
        cy.goToSettings();
    });

    it('Test 1: Verify that the employee can access the Settings page and view the available settings categories', () => {

        // Verify URL
        cy.url().should('include', '/setting');

        // Verify Profile category
        cy.contains('button', 'Profile')
            .should('be.visible')
            .click();

        cy.contains('button', 'Profile')
            .should('have.attr', 'aria-selected', 'true');

        // Verify Finance category
        /*cy.contains('button', 'Finance')
            .should('be.visible')*/

        // Verify Password category
        cy.contains('button', 'Password')
            .should('be.visible')

    });

    it('Test 2: Verify that the employee can view and edit their profile information', () => {

    // Ensure Profile tab is active
    cy.contains('button', 'Profile')
        .should('be.visible')
        .click();

    cy.contains('button', 'Profile')
        .should('have.attr', 'aria-selected', 'true');

    // Verify First Name field
    cy.get('input[name="firstName"]')
        .should('be.visible')

    // Verify Last Name field
    cy.get('input[name="lastName"]')
        .should('be.visible')
    
    // Verify Email Address field
    cy.get('input[name="email"]')
        .should('be.visible')

    // Verify Phone Number field
    cy.get('input[name="phoneNumber"]')
        .should('be.visible')

    // Verify Role field
    cy.get('input[name="department"]')
        .should('be.visible')

    // Verify Update Information button
    cy.contains('button', 'Update Information')
        .scrollIntoView()
        .should('be.visible')
        .and('be.enabled');

    });

    /*it('Test 3: Employee should be able to view Finance settings and copy account details', () => {

    // Open Finance tab
    cy.contains('button', 'Finance')
        .scrollIntoView()
        .should('be.visible')
        .click();

    // Verify Finance tab is active
    cy.contains('button', 'Finance')
        .should('have.attr', 'aria-selected', 'true');

    // Verify Account Name field
    cy.contains('label', 'Account Name')
        .scrollIntoView()
        .should('be.visible');

    // Verify Account Number field
    cy.contains('label', 'Account Number')
        .should('be.visible');

    // Verify Bank Name field
    cy.contains('label', 'Bank Name')
        .should('be.visible');

    // Verify Copy Account Details button
    cy.contains('button', 'Copy Account Details')
        .scrollIntoView()
        .should('be.visible')
        .and('be.enabled');

    });*/

    it('Test 3: Employee should be able to view the Password settings form and see all required fields with an enabled Change Password button', () => {

    // Open Password tab
    cy.contains('button', 'Password')
        .scrollIntoView()
        .should('be.visible')
        .click();

    // Verify Password tab is active
    cy.contains('button', 'Password')
        .should('have.attr', 'aria-selected', 'true');

    // Verify Old Password field
    cy.get('input[name="oldPassword"]')
        .should('exist')
        .and('be.visible');

    // Verify New Password field
    cy.get('input[name="newPassword"]')
        .should('exist')
        .and('be.visible');

    // Verify Change Password button
    cy.contains('button', 'Change Password')
        .scrollIntoView()
        .should('be.visible')
        .and('be.enabled');

    });

});
describe('Notifications', () => {

    beforeEach(() => {

        cy.loginAsAdmin();
        cy.goToNotifications();

    });

    it('TCO1 - After clicking on Notifications, the employee is redirected to the Notifications default page .', () => {

        // Verify Notifications page loads
        cy.url()
            .should('include', '/notifications');

        // Verify Notifications and Announcements tabs are visible
        cy.get('button[role="tab"]')
            .contains('Notification')
            .scrollIntoView()
            .should('be.visible')
            .and('have.attr', 'data-state', 'active')
            .and('have.attr', 'aria-selected', 'true');

         cy.get('button[role="tab"]')
            .contains('Announcement')
            .should('be.visible')
            .and('have.attr', 'data-state', 'inactive')

         // Verify Filter button
    cy.contains('button', 'Filter')
        .should('be.visible');

    // Verify Mark all as read button
    cy.contains('button', 'Mark all as read')
        .should('be.visible');

    cy.get('.bg-accent-foreground')
      .should('have.length.greaterThan', 0);

    cy.get('.bg-accent-foreground')
      .first()
      .within(() => {

        cy.get('img[alt="notification-icon"]')
            .should('be.visible');

        cy.get('p.text-secondary-foreground')
            .should('be.visible')
            .invoke('text')
            .should('not.be.empty');

        cy.contains('button', 'View')
            .should('be.visible');

        });

    });

    it('TC02 - Verify that the employee can access the Announcement tab and view all announcement fields', () => {

    cy.goToNotifications();

    // Open Announcement tab
    cy.contains('button', 'Announcement')
        .should('be.visible')
        .click();

    // Verify Announcement tab is active
    cy.contains('button', 'Announcement')
        .should('have.attr', 'aria-selected', 'true');

    // Verify Notification tab is inactive
    cy.contains('button', 'Notification')
        .should('have.attr', 'aria-selected', 'false');

    // Verify Title field
    cy.get('input[name="title"]')
        .should('be.visible')
        .and('have.attr', 'placeholder', 'Enter Title');

    // Verify Message field
    cy.get('textarea[name="body"]')
        .should('be.visible');

    // Verify Broadcast checkbox
    cy.get('button[role="checkbox"]')
        .should('be.visible')
        .and('have.attr', 'aria-checked', 'true');

    cy.contains('Broadcast to all members')
        .should('be.visible');

    // Verify Send Announcement button
    cy.contains('button', 'Send Announcement')
        .scrollIntoView()
        .should('be.visible')
        .and('be.enabled');

    });

});
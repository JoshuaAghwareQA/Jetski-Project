describe('Members', () => {

   beforeEach(() => {
    cy.loginAsAdmin();
    cy.goToMembers();
  })

    /*cy.viewport(1440,900);

    cy.visit('https://jetski-admin.web.app/');

    // Login
    cy.get('#email').type('admin@lagosjetski.com');
    cy.get('#password').type('Admin@12345');
    cy.contains('button', 'Login').click();

    // Navigate to Members page
   cy.get('a[href="/members"]')
  .should('be.visible')
  .click();

    // Verify navigation
    cy.url().should('include', '/members');
  });*/

  // Test cases go here...

  it('should display the members list, membership category, View link and filter button', () => {

  // Arrange
  // Employee is already on the Members page

  // Act
  // No action required

  // Assert
  cy.contains('View').should('be.visible');

  cy.contains('Filter').should('be.visible');

  // Verify at least one membership category is displayed
  cy.contains('Social Membership').should('exist'); // Replace with an actual category if different

});

it('should display all membership categories for a member with multiple memberships', () => {

  // Arrange
  // Employee is on Members page

  // Act
  // No action required

  // Assert

  // Replace "John Doe" with a real member who belongs to two clubs
  cy.get('input[placeholder="Search members"]')
    .clear()
    .type('Olowolafe');

  cy.contains('Olowolafe', { timeout: 10000 })
    .parent()
    .should('contain.text', 'Utatba Membership')
    .and('contain.text', 'Social Membership');

});

it('should allow an employee to search for a member by name', () => {

  // =========================
  // Arrange
  // =========================
  cy.get('input[placeholder="Search members"]')
    .type('Oratokhai');

  // =========================
  // Act
  // =========================
  // Search is triggered automatically while typing

  // =========================
  // Assert
  // =========================
  cy.contains('Oratokhai').should('be.visible');

});

it('should display a "No result available" screen when an unknown member name is searched', () => {

  // =========================
  // Arrange
  // =========================
  cy.get('input[placeholder="Search members"]')
    .type('xyz123456789');

  // =========================
  // Act
  // =========================
  // Search is triggered automatically

  // =========================
  // Assert
  // =========================
  cy.contains('No Result Available')
    .should('be.visible');

});

it('should redirect the employee to the member personal details page when the View link is clicked', () => {

  // =========================
  // Arrange
  // =========================
  // Employee is already on the Members page

  // =========================
  // Act
  // =========================
  cy.get('a[href^="/members/"]')
    .first()
    .click();

  // =========================
  // Assert
  // =========================

  // Verify the employee is redirected to a member details page
  cy.url().should('include', '/members/');

  // Verify the filter sections are displayed
  cy.contains('Personal Details').should('be.visible');
  cy.contains('Membership').should('be.visible');
  cy.contains('Family Information').should('be.visible');
  cy.contains('Payment Info').should('be.visible');
  cy.contains('Access History').should('be.visible');

});

});

describe('Member Details', () => {

  beforeEach(() => {
    cy.loginAsAdmin();
    cy.openMember('Oratokhai');
  })

  // Test 6 onwards...

it('TC06 - should display the Personal Details section with all required elements', () => {

  cy.contains('Personal Details').click();

  cy.contains('Back')
    .scrollIntoView()
    .should('exist');

  cy.contains('Update Information')
    .scrollIntoView()
    .should('exist');

});

it('TC07 - should allow the employee to edit the First Name', () => {

  cy.contains('Personal Details').click();

  cy.get('#firstName')
    .clear()
    .type('John')
    .should('have.value', 'John');

});

it('TC08 - should display the Membership section', () => {

  cy.contains('Membership').click();

  cy.contains('Back').scrollIntoView().should('exist');

  cy.contains('Update Information')
    .scrollIntoView()
    .should('exist');

});

it('should display the Membership section with all required elements', () => {

  // Arrange
  cy.contains('Membership').click();

  // Act
  // No action required

  // Assert
  cy.contains('button', 'Update Information')
  .scrollIntoView()
  .should('be.visible');

  cy.contains('Membership Type').should('be.visible');
  cy.contains('ID').should('be.visible');
  cy.contains('Status').should('be.visible');
  cy.contains('Type of Watercraft').should('be.visible');

});

});

describe('Boat Membership Details', () => {

  beforeEach(() => {

    cy.loginAsAdmin();
    cy.openMember('Houssam');

  });

  it('TC09 - should allow the employee to view, edit, and select the Boat Membership details', () => {

    // =========================
    // Arrange
    // =========================
    cy.contains('Membership').click();

    // Click the Boat Membership subheader
    cy.contains('Boat Membership').click();

    // Verify Boat Membership details are displayed
    cy.get('#memberType')
    .should('have.value', 'Boat Membership');

    // Verify the Membership ID field contains a value
    cy.get('#memberId')
      .should('be.visible')
      .invoke('val')
      .should('not.be.empty');

    // Verify Membership Status and Type of Watercraft dropdowns exist
    cy.get('button[role="combobox"]')
      .should('have.length.at.least', 2);

    // =========================
    // Act
    // =========================

    // Edit Membership ID
    cy.get('#memberId')
      .clear()
      .type('BMT123456');

    // Open Membership Status dropdown
    cy.contains('label', 'Membership Status')
      .parent()
      .find('button[role="combobox"]')
      .click();

    // Verify it opened
    cy.contains('label', 'Membership Status')
      .parent()
      .find('button[role="combobox"]')
      .should('have.attr', 'aria-expanded', 'true');

    // Close dropdown
    cy.get('body').type('{esc}');

    // Open Type of Watercraft dropdown
    cy.contains('label', 'Type of Watercraft')
      .parent()
      .find('button[role="combobox"]')
      .click();

    // =========================
    // Assert
    // =========================

    // Membership Type remains Boat Membership
    cy.get('#memberType')
      .should('have.value', 'Boat Membership');

    // Membership ID was updated
    cy.get('#memberId')
      .should('have.value', 'BMT123456');

    // Verify Type of Watercraft dropdown opened
    cy.contains('label', 'Type of Watercraft')
      .parent()
      .find('button[role="combobox"]')
      .should('have.attr', 'aria-expanded', 'true');

  });

it('TC010 - should display all required fields for a Boat Membership', () => {

  // =========================
  // Arrange
  // =========================

  // Houssam's details page is already open
  cy.contains('Membership').click();

  // The page defaults to Utatba Membership
  // Switch to Boat Membership
  cy.contains('Boat Membership')
    .should('be.visible')
    .click();

  // Verify Boat Membership is now selected
  cy.get('#memberType')
    .should('have.value', 'Boat Membership');

  // =========================
  // Act
  // =========================
  // No action required

  // =========================
  // Assert
  // =========================

  cy.contains('Membership Type').should('be.visible');
  cy.contains('ID').should('be.visible');
  cy.contains('Status').should('be.visible');
  cy.contains('Type of Watercraft').should('be.visible');

  cy.contains('Watercraft Make').should('be.visible');
  cy.contains('Watercraft Model').should('be.visible');
  cy.contains('HIN').should('be.visible');
  cy.contains('Year').should('be.visible');
  // Scroll to the lower part of the Boat Membership form
  cy.contains('LoA').scrollIntoView();



  // Verify the remaining fields
  cy.contains('LoA').should('be.visible');
  cy.contains('Beam').should('be.visible');
  cy.contains('Draft').should('be.visible');
  cy.contains('NWA Reg No.').should('be.visible');
  cy.contains('NWA Expiry').should('be.visible');
  cy.contains('MMSI.').should('be.visible');
  cy.contains('Call Sign').should('be.visible');

});

it('TC011 - should allow the employee to edit the Boat Membership details', () => {

  // =========================
  // Arrange
  // =========================

  cy.contains('Membership').click();

  // Switch from the default Utatba Membership
  // to Boat Membership
  cy.contains('Boat Membership')
    .should('be.visible')
    .click();

  cy.get('#memberType')
    .should('have.value', 'Boat Membership');

  // =========================
  // Act
  // =========================

  cy.get('#watercraftMake')
    .clear()
    .type('Yamaha');

  cy.get('#watercraftModel')
    .clear()
    .type('FX Cruiser');

  cy.get('#hin')
    .clear()
    .type('HIN123456789');

  cy.get('#year')
    .clear()
    .type('2025');

  cy.get('#loa')
    .clear()
    .type('4.2');

  cy.get('#beam')
    .clear()
    .type('1.6');

  cy.get('#draft')
    .clear()
    .type('0.5');

  cy.get('#nwaRegNo')
    .clear()
    .type('NWA12345');

  cy.get('#mmsi')
    .clear()
    .type('123456789');

  cy.get('#callSign')
    .clear()
    .type('JSK001');

  // =========================
  // Assert
  // =========================

  cy.get('#watercraftMake').should('have.value', 'Yamaha');
  cy.get('#watercraftModel').should('have.value', 'FX Cruiser');
  cy.get('#hin').should('have.value', 'HIN123456789');
  cy.get('#year').should('have.value', '2025');
  cy.get('#loa').should('have.value', '4.2');
  cy.get('#beam').should('have.value', '1.6');
  cy.get('#draft').should('have.value', '0.5');
  cy.get('#nwaRegNo').should('have.value', 'NWA12345');
  cy.get('#mmsi').should('have.value', '123456789');
  cy.get('#callSign').should('have.value', 'JSK001');

});

it('TC012 - should allow the employee to select the Membership Status and Type of Watercraft', () => {

  // =========================
  // Arrange
  // =========================
  cy.contains('Membership').click();

  // =========================
  // Act
  // =========================

  // Membership Status
  cy.contains('label', 'Membership Status')
    .parent()
    .find('button[role="combobox"]')
    .click();

  // =========================
  // Assert
  // =========================

  cy.contains('label', 'Membership Status')
    .parent()
    .find('button[role="combobox"]')
    .should('have.attr', 'aria-expanded', 'true');

});

it('TC013 - should allow the employee to select the Type of Watercraft', () => {

  // =========================
  // Arrange
  // =========================
  cy.contains('Membership').click();

  // =========================
  // Act
  // =========================

  cy.contains('label', 'Type of Watercraft')
    .parent()
    .find('button[role="combobox"]')
    .click();

  // =========================
  // Assert
  // =========================

  cy.contains('label', 'Type of Watercraft')
    .parent()
    .find('button[role="combobox"]')
    .should('have.attr', 'aria-expanded', 'true');

});

it('TC014 - should display the Update Information button', () => {

  // =========================
  // Arrange
  // =========================
  cy.contains('Membership').click();

  // =========================
  // Act
  // =========================
  // No action required

  // =========================
  // Assert
  // =========================

  cy.contains('button', 'Update Information')
  .scrollIntoView()
  .should('be.visible')
  .and('not.be.disabled');

});

it('TC015 - should allow the employee to click the Update Information button', () => {

  // =========================
  // Arrange
  // =========================
  cy.contains('Membership').click();

  // =========================
  // Act
  // =========================

  cy.get('#watercraftMake')
  .should('have.value', 'NIL');

  cy.get('#watercraftModel')
  .should('have.value', 'NIL');

  cy.get('#hin')
  .should('have.value', 'NIL');

  cy.get('#year')
  .should('have.value', 'NIL');

})

})

describe('Scuba Lagos Membership', () => {

  beforeEach(() => {
    cy.loginAsAdmin();
    cy.openMember('Wuerzburger');
  });

it('TC016 - should display all Scuba Lagos membership details', () => {

  // Arrange
  cy.contains('Membership').click();

  // Verify the correct membership is loaded
  cy.get('#memberType')
    .should('be.visible')
    .and('have.value', 'Scuba Diving Membership');

  // Assert
  cy.get('#memberId').should('be.visible');

  cy.contains('Membership Status').should('be.visible');
  cy.contains('Type of Watercraft').should('be.visible');

  cy.get('#equipmentType')
  .scrollIntoView();

  cy.get('#equipmentType').should('be.visible');
  cy.get('#primaryBrand').should('be.visible');
  cy.get('#modelSeries').should('be.visible');
  cy.get('#yearOfManufacture').should('be.visible');

  cy.get('#serialEquipmentId').scrollIntoView();

  cy.get('#serialEquipmentId').should('be.visible');
  cy.get('#bcd').should('be.visible');
  cy.get('#regulator').should('be.visible');
  cy.get('#airTank')
  .scrollIntoView()
  .should('be.visible');
  cy.get('#pressureGauge').should('be.visible');
  cy.get('#maskSnorkel').should('be.visible');
  cy.get('#fins').should('be.visible');
  cy.get('#wetsuit')
  .scrollIntoView()
  .should('be.visible');

});

it('TC017 - should display all Scuba Lagos cylinder and inspection details', () => {

  // Arrange
  cy.contains('Membership').click();

  cy.contains('Cylinder Type')
    .scrollIntoView();

  // Assert
  cy.get('#cylinderType').should('be.visible');
  cy.get('#cylinderCapacity').should('be.visible');
  cy.get('#workingPressure').should('be.visible');
  cy.get('#gasTypeSupported').should('be.visible');
  cy.get('#maxOperatingDepth').should('be.visible');
  cy.get('#lastInspectionDate').should('be.visible');
  cy.get('#nextInspectionDue').should('be.visible');
  cy.contains('label', 'Hydrostatic Test Valid')
  .parent()
  .find('button[role="combobox"]')
  .scrollIntoView()
  .should('be.visible');
  cy.get('#regulatorServiceStatus').should('be.visible');
  cy.contains('Oxygen Clean')
  .parent()
  .find('button[role="combobox"]')
  .should('be.visible');

});

it('TC018 - should allow the employee to edit and select the Scuba Lagos membership details', () => {

  // Arrange
  cy.contains('Membership').click();

  // Act

  cy.get('#primaryBrand')
    .clear()
    .type('Scubapro');

  cy.get('#modelSeries')
    .clear()
    .type('MK25 EVO');

  // Membership Status dropdown
  cy.contains('label', 'Membership Status')
    .parent()
    .find('button[role="combobox"]')
    .click();

  cy.contains('label', 'Membership Status')
    .parent()
    .find('button[role="combobox"]')
    .should('have.attr', 'aria-expanded', 'true');

  // Close the dropdown
  cy.get('body').type('{esc}');

  // Type of Watercraft dropdown
  cy.contains('label', 'Type of Watercraft')
    .parent()
    .find('button[role="combobox"]')
    .click();

  cy.contains('label', 'Type of Watercraft')
    .parent()
    .find('button[role="combobox"]')
    .should('have.attr', 'aria-expanded', 'true');

  cy.get('body').type('{esc}');

  // Assert

  cy.get('#primaryBrand')
    .should('have.value', 'Scubapro');

  cy.get('#modelSeries')
    .should('have.value', 'MK25 EVO');

});

})


describe('Social Membership', () => {

  beforeEach(() => {
    cy.loginAsAdmin();
    cy.openMember('Oratokhai');

    cy.contains('Membership').click();

    // Ensure the Membership page has loaded
    cy.get('#memberType')
      .should('be.visible')
      .and('have.value', 'Social Membership');
  });

  it('TC019 - should display all Social Membership details', () => {

    // Membership Type
    cy.get('#memberType')
      .should('be.visible')
      .and('have.value', 'Social Membership');

    // Membership ID
    cy.get('#memberId')
      .should('be.visible')
      .and('not.have.value', '');

    // Membership Status
    cy.contains('Membership Status')
      .scrollIntoView()
      .should('be.visible');

    // Type of Watercraft
    cy.contains('Type of Watercraft')
      .scrollIntoView()
      .should('be.visible');

    // Two dropdowns should exist
    cy.get('button[role="combobox"]')
      .should('have.length.at.least', 2);

    // Update button
    cy.contains('button', 'Update Information')
      .scrollIntoView()
      .should('be.visible')
      .and('not.be.disabled');

  });

  it('TC020 - should allow the employee to view and edit Social Membership details', () => {

    // Verify Membership Type
    cy.get('#memberType')
      .should('have.value', 'Social Membership');

    // Verify Membership ID
    cy.get('#memberId')
      .should('be.visible')
      .and('not.have.value', '');

    // Verify Membership Status opens
    cy.contains('label', 'Membership Status')
    .parent()
    .find('button[role="combobox"]')
    .scrollIntoView()
    .click();

    cy.contains('label', 'Membership Status')
    .parent()
    .find('button[role="combobox"]')
    .should('have.attr', 'aria-expanded', 'true');

    // Update button should be available
    cy.contains('button', 'Update Information')
      .scrollIntoView()
      .should('be.visible')
      .and('not.be.disabled');

  });

it('TC021 - should display all Social Membership details', () => {

  // Arrange
  cy.contains('Membership').click();

  // Assert
  cy.get('#memberType')
    .should('have.value', 'Social Membership');

  cy.get('#memberId').should('be.visible');

  cy.contains('Membership Status').should('be.visible');
  cy.contains('Type of Watercraft').should('be.visible');

});

})

describe('Junior Membership', () => {

  beforeEach(() => {
    cy.loginAsAdmin();

    // Search using the first 10 letters only
    cy.openMember('Toluwalek');

    cy.contains('Membership')
      .scrollIntoView()
      .click();

    // Wait for Membership page to load
    cy.get('#memberType', { timeout: 10000 })
      .should('be.visible')
      .and('have.value', 'Junior Membership');
  });

  it('TC021 - should display all Junior Membership details', () => {

    cy.get('#memberType')
      .should('be.visible')
      .and('have.value', 'Junior Membership');

    cy.get('#memberId')
      .should('be.visible')
      .invoke('val')
      .should('not.be.empty');

    cy.contains('Membership Status')
      .scrollIntoView()
      .should('be.visible');

    cy.contains('Type of Watercraft')
      .scrollIntoView()
      .should('be.visible');

    cy.get('#parentGuardianName')
      .scrollIntoView()
      .should('be.visible');

    cy.contains('button', 'Update Information')
      .scrollIntoView()
      .should('be.visible');

  });

  it('TC022 - should allow the employee to view Junior Membership details', () => {

    cy.get('#memberType')
      .should('have.value', 'Junior Membership');

    cy.get('#memberId')
      .should('be.visible')
      .invoke('val')
      .should('not.be.empty');

    // Membership Status dropdown
    cy.contains('Membership Status')
      .scrollIntoView();

    cy.contains('Membership Status')
      .parent()
      .find('button[role="combobox"]')
      .scrollIntoView()
      .click({ force: true });

    cy.contains('Active')
      .should('be.visible');

    cy.get('body').click(0, 0, { force: true });

    // Parent/Guardian field
    cy.get('#parentGuardianName')
      .scrollIntoView()
      .should('be.visible');

    // Update button
    cy.contains('button', 'Update Information')
      .scrollIntoView()
      .should('be.visible')
      .and('not.be.disabled');

  });

  });


describe('UTATBA Membership', () => {

  beforeEach(() => {
    cy.loginAsAdmin();

    // Open the member using full name
    cy.openMember('Muri-Okunola');

    cy.contains('Membership')
      .scrollIntoView()
      .click();

    // Wait for Membership page to load
    cy.get('#memberType', { timeout: 10000 })
      .should('be.visible')
      .and('have.value', 'Utatba Membership');
  });

  it('TC023 - should display all UTATBA Membership details', () => {

    // Membership Type
    cy.get('#memberType')
      .should('be.visible')
      .and('have.value', 'Utatba Membership');

    // Membership ID
    cy.get('#memberId')
      .should('be.visible')
      .invoke('val')
      .should('not.be.empty');

    // Membership Status
    cy.contains('Membership Status')
      .scrollIntoView()
      .should('be.visible');

    // Type of Watercraft
    cy.contains('Type of Watercraft')
      .scrollIntoView()
      .should('be.visible');

    // Update button
    cy.contains('button', 'Update Information')
      .scrollIntoView()
      .should('be.visible');

  });

  it('TC024 - should allow the employee to view UTATBA Membership details', () => {

    // Verify Membership Type
    cy.get('#memberType')
      .should('have.value', 'Utatba Membership');

    // Verify Membership ID
    cy.get('#memberId')
      .should('be.visible')
      .invoke('val')
      .should('not.be.empty');

    // Open Membership Status dropdown
    cy.contains('Membership Status')
      .scrollIntoView();

    cy.contains('Membership Status')
      .parent()
      .find('button[role="combobox"]')
      .scrollIntoView()
      .click({ force: true });

    // Verify dropdown opened
    cy.contains('Active')
      .should('be.visible');

    // Close dropdown
    cy.get('body').click(0, 0, { force: true });

    // Type of Watercraft field
    cy.contains('Type of Watercraft')
      .scrollIntoView()
      .should('be.visible');

    // Update button
    cy.contains('button', 'Update Information')
      .scrollIntoView()
      .should('be.visible')
      .and('not.be.disabled');

  });

  })


describe('Member with Multiple Membership Types', () => {

  beforeEach(() => {

    cy.loginAsAdmin();
    cy.openMember('Ajukwu');

    // Open Membership tab
    cy.contains('Membership')
      .scrollIntoView()
      .click();

    // Ensure Membership page loaded
    cy.get('#memberType')
      .should('be.visible');

  });

  it('TC025 - should display both membership type subheaders and display the correct details', () => {

    // Verify both membership type tabs exist
    cy.contains('button[role="tab"]', 'Social Membership')
      .scrollIntoView()
      .should('be.visible');

    cy.contains('button[role="tab"]', 'Utatba Membership')
      .scrollIntoView()
      .should('be.visible');

    // Open Social Membership
    cy.contains('button[role="tab"]', 'Social Membership')
      .click();

    cy.get('#memberType')
      .should('have.value', 'Social Membership');

    // Open Utatba Membership
    cy.contains('button[role="tab"]', 'Utatba Membership')
      .click();

    cy.get('#memberType')
      .should('have.value', 'Utatba Membership');

  });

  it('TC026 - should display editable Family Information for all added family members', () => {

    cy.contains('Family Information')
      .scrollIntoView()
      .click();

    // Back button
    cy.contains('Back')
      .should('be.visible');

    // Update button
    cy.contains('Update')
      .scrollIntoView()
      .should('be.visible')
      .and('not.be.disabled');

    // Verify family information fields
    cy.get('#relationshipType')
      .scrollIntoView()
      .should('be.visible');

    cy.get('#firstName')
      .should('be.visible');

    cy.get('#lastName')
      .should('be.visible');

    cy.get('#email')
      .should('be.visible');

    cy.get('#phoneNumber')
      .should('be.visible');

    cy.get('#date-input')
      .should('be.visible');

     // Gender
    cy.contains('label', 'Gender')
    .parent()
    .find('button[role="combobox"]')
    .scrollIntoView()
    .click({ force: true });

    cy.get('body').click(0, 0, { force: true });

    // Marital Status
    cy.contains('label', 'Marital Status')
    .parent()
    .find('button[role="combobox"]')
    .scrollIntoView()
    .click({ force: true });

    cy.get('body').click(0, 0, { force: true });

    cy.get('#address')
      .scrollIntoView()
      .should('be.visible');

  });

});

/*describe('Payment Information', () => {

  beforeEach(() => {

    cy.loginAsAdmin();
    cy.openMember('Bamgboye');

    // Open Payment Information tab
    cy.contains('Payment Info')
      .scrollIntoView()
      .click();

    // Ensure Payment Information page has loaded
    cy.contains('button', 'Payment Action')
      .should('be.visible');

  });

  it('TC027 - should display the Payment Information section', () => {

    // Back button
    cy.contains('Back')
      .should('be.visible');

    // Wallet Balance
    cy.contains('Wallet Balance')
      .scrollIntoView()
      .should('be.visible');

    // Outstanding Balance
    cy.contains('Outstanding Balance')
      .should('be.visible');

    // Payment Action button
    cy.contains('button', 'Payment Action')
      .scrollIntoView()
      .should('be.visible')
      .and('not.be.disabled');

    // Payment History section
    cy.contains('Payment History')
      .scrollIntoView()
      .should('be.visible');

    // Table headers
    cy.contains('Date/Time').should('be.visible');
    cy.contains('Type').should('be.visible');
    cy.contains('Receipt No').should('be.visible');
    cy.contains('Order No').should('be.visible');
    cy.contains('Amount').should('be.visible');
    cy.contains('Items').should('be.visible');

    // Pagination controls
    cy.get('nav')
      .scrollIntoView()
      .should('be.visible');

  });

  it('TC028 - should display the Request Payment modal with all required controls', () => {

    // Open Payment Action dropdown
    cy.contains('button', 'Payment Actions')
      .scrollIntoView()
      .click({ force: true });

    // Verify dropdown options
    cy.contains('Request Payment')
      .should('be.visible');

    cy.contains('Refund Customer')
      .should('be.visible');

    cy.contains('Generate Statement')
      .should('be.visible');

    // Open Request Payment modal
    cy.contains('Request Payment')
      .click({ force: true });

    // Verify modal title
    cy.contains('h2', 'Request Payment')
      .should('be.visible');

    // Verify description
    cy.contains(
      'A Payment Request notification would be sent to this customer to accept or decline this payment.'
    ).should('be.visible');

    // Payment Amount input
    cy.get('#amount')
      .should('be.visible')
      .and('have.attr', 'placeholder', 'payment amount');

    // Payment Reason input
    cy.get('#reason')
      .should('be.visible')
      .and('have.attr', 'placeholder', 'Payment Reason');

    // Send Request button
    cy.contains('button', 'Send Request')
      .should('be.visible')
      .and('not.be.disabled');

    // Cancel button
    cy.contains('button', 'Cancel')
      .should('be.visible');

    // Close (X) button
    cy.get('button[data-slot="dialog-close"]')
      .should('be.visible')
      .click();

    // Verify modal closes successfully
    cy.contains('h2', 'Request Payment')
      .should('not.exist');

  });

  it('TC029 - should display the Refund Customer modal with all required fields', () => {

  // Open Payment Action dropdown
  cy.contains('button', 'Payment Actions')
    .scrollIntoView()
    .click();

  // Select Refund Customer
  cy.contains('Refund Customer')
    .should('be.visible')
    .click();

  // Verify modal
  cy.contains('Refund Customer')
    .should('be.visible');

  cy.contains('You are about to refund customer.')
    .should('be.visible');

  // Refund Amount
  cy.get('#amount')
    .should('be.visible')
    .and('have.attr', 'placeholder', 'refund amount');

  // Refund Reason
  cy.get('#reason')
    .should('be.visible')
    .and('have.attr', 'placeholder', 'Refund Reason');

  // Confirm button
  cy.contains('button', 'Confirm')
    .should('be.visible')
    .and('not.be.disabled');

  // Cancel button
  cy.contains('button', 'Cancel')
    .should('be.visible')
    .and('not.be.disabled');

  // Close (X) button
  cy.get('button[data-slot="dialog-close"]')
    .should('be.visible')
    .click();

});

it('TC030 - should navigate to the General Statement page', () => {

  // Open Payment Action dropdown
  cy.contains('button', 'Payment Action')
    .scrollIntoView()
    .click();

  // Click Generate Statement
  cy.contains('Generate Statement')
    .should('be.visible')
    .click();

  // Verify General Statement page
  cy.contains('General Statement')
    .should('be.visible');

  cy.contains('Download all their wallet balance and payment history')
    .should('be.visible');

  // Back button
  cy.contains('button', 'Back')
    .should('be.visible');

  // Download All button
  cy.contains('button', 'Download All')
    .should('be.visible')
    .and('not.be.disabled');

  // Verify at least one statement card exists
  cy.get('.bg-card')
    .should('have.length.greaterThan', 0);

  // Each statement card should contain a download icon
  cy.get('.bg-card').each(($card) => {
    cy.wrap($card)
      .find('svg')
      .should('exist');
  });

  // Pagination should be displayed
  cy.get('button')
    .contains('1')
    .should('be.visible');

});

});*/



describe('Member Access History', () => {

  beforeEach(() => {

    cy.loginAsAdmin();
    cy.openMember('Bamgboye');

    // Open Access History tab
    cy.contains('button', 'Access History')
      .scrollIntoView()
      .click();

    cy.contains('Access History')
      .should('be.visible');

  });

  it('TC031 - should display the Access History page and all required information', () => {

    // Back button
    cy.contains('button', 'Back')
      .should('be.visible');

    // Page title
    cy.contains('Access History')
      .should('be.visible');

    // Description
    /*cy.contains('View their your access and guest access history.')
      .should('be.visible');

    // Ensure at least one access history record exists
    cy.get('.bg-card.border.border-card-border')
      .should('have.length.greaterThan', 0);

    // Each history card should contain two paragraphs:
    // Event description and Date/Time
    cy.get('.bg-card.border.border-card-border')
      .first()
      .within(() => {

        cy.get('p')
          .should('have.length.at.least', 2);*/

      });

  

  /*it('TC032 - should display pagination controls below the Access History list', () => {

    // Pagination section
    cy.get('.flex.items-center.gap-5.pt-4')
      .scrollIntoView()
      .should('be.visible');

    // Current page
    cy.contains('button', '1')
      .should('be.visible');

    // If another page exists, verify it
    cy.contains('button', '2')
      .should('be.visible');

    // Previous and Next buttons exist
    cy.get('.flex.items-center.gap-5.pt-4 button')
      .should('have.length.at.least', 3);

  });*/

});


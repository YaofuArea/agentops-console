describe('Settings & RBAC', () => {
  beforeEach(() => {
    cy.visit('/settings');
  });

  it('shows profile tab by default', () => {
    cy.contains('Profile').should('be.visible');
    cy.contains('Alex Kim').should('be.visible');
    cy.contains('alex.kim@acme.io').should('be.visible');
  });

  it('shows current role badge', () => {
    cy.contains('admin').should('be.visible');
  });

  it('can switch to organization tab', () => {
    cy.contains('Organization').click();
    cy.contains('Acme Corp').should('be.visible');
    cy.contains('Enterprise').should('be.visible');
  });

  it('can switch to notifications tab', () => {
    cy.contains('Notifications').click();
    cy.contains('Run failures').should('be.visible');
    cy.contains('Eval regressions').should('be.visible');
  });

  it('can switch role and it reflects in header', () => {
    cy.contains('viewer').click();
    cy.contains('viewer').should('be.visible');
  });

  it('role switch removes New Workflow button for viewers', () => {
    cy.visit('/workflows');
    cy.contains('New Workflow').should('be.visible');

    cy.visit('/settings');
    cy.contains('viewer').click();

    cy.visit('/workflows');
    cy.contains('New Workflow').should('not.exist');
  });
});

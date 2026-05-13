describe('Audit Logs', () => {
  beforeEach(() => {
    cy.visit('/audit');
  });

  it('displays audit log table', () => {
    cy.get('table').should('be.visible');
    cy.contains('Alex Kim').should('be.visible');
    cy.contains('workflow.update').should('be.visible');
  });

  it('can search audit logs', () => {
    cy.get('input[placeholder*="Search"]').type('deploy');
    cy.contains('deployment.request').should('be.visible');
    cy.contains('workflow.update').should('not.exist');
  });

  it('shows IP addresses in table', () => {
    cy.contains('10.0.0.1').should('be.visible');
  });

  it('shows action color badges', () => {
    cy.contains('workflow.create').should('be.visible');
    cy.contains('deployment.approve').should('be.visible');
  });
});

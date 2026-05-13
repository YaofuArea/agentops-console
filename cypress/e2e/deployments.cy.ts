describe('Deployments', () => {
  beforeEach(() => {
    cy.visit('/deployments');
  });

  it('shows pending approval banner', () => {
    cy.contains('Pending Approval').should('be.visible');
    cy.contains('Code Review Assistant').should('be.visible');
  });

  it('opens approval modal when clicking Review', () => {
    cy.contains('Review').first().click();
    cy.contains('Review Deployment').should('be.visible');
    cy.contains('Approve & Deploy').should('be.visible');
    cy.contains('Reject').should('be.visible');
  });

  it('shows production warning in approval modal for production deployments', () => {
    // Find a pending deployment targeting production or staging
    cy.contains('Review').first().click();
    cy.get('[class*="yellow"]').contains('production').then(() => {
      cy.contains('targets production').should('be.visible');
    });
  });

  it('can approve a deployment', () => {
    cy.contains('Review').first().click();
    cy.contains('Approve & Deploy').click();
    cy.contains('Review Deployment').should('not.exist');
  });

  it('can reject a deployment', () => {
    cy.contains('Review').first().click();
    cy.contains('Reject').click();
    cy.contains('Review Deployment').should('not.exist');
  });

  it('shows deployment history table', () => {
    cy.contains('All Deployments').should('be.visible');
    cy.get('table').should('be.visible');
    cy.get('tbody tr').should('have.length.greaterThan', 1);
  });

  it('rollback button is present for deployed workflows', () => {
    cy.contains('Rollback').should('be.visible');
  });
});

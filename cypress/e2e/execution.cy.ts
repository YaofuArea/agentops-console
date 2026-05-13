describe('Execution Monitor', () => {
  beforeEach(() => {
    cy.visit('/execution');
  });

  it('displays run list panel', () => {
    cy.contains('Runs').should('be.visible');
    cy.contains('Customer Support Agent').should('be.visible');
  });

  it('shows empty detail state when no run selected', () => {
    cy.contains('Select a run to view details').should('be.visible');
  });

  it('shows run detail when clicking a run', () => {
    cy.get('[class*="cursor-pointer"]').first().click();
    cy.contains('Step Trace').should('be.visible');
    cy.contains('Live Log').should('be.visible');
  });

  it('shows cancel button for running jobs', () => {
    // Find a running run and click it
    cy.get('[class*="animate-pulse"]').first().parents('[class*="cursor-pointer"]').first().click();
    cy.contains('Cancel').should('be.visible');
  });

  it('live log panel exists and has filter input', () => {
    cy.get('[class*="cursor-pointer"]').first().click();
    cy.get('input[placeholder="Filter..."]').should('be.visible');
  });
});

describe('Evaluation Dashboard', () => {
  beforeEach(() => {
    cy.visit('/evaluation');
  });

  it('shows summary metric cards', () => {
    cy.contains('Pass Rate').should('be.visible');
    cy.contains('Avg Latency').should('be.visible');
    cy.contains('Avg Cost / Run').should('be.visible');
    cy.contains('Total Cases').should('be.visible');
  });

  it('shows pass rate trend chart', () => {
    cy.contains('Pass Rate Trend').should('be.visible');
  });

  it('shows eval runs table', () => {
    cy.contains('Evaluation Runs').should('be.visible');
    cy.get('table tbody tr').should('have.length.greaterThan', 5);
  });

  it('shows regression badges for flagged runs', () => {
    cy.contains('Regression').should('be.visible');
  });

  it('shows latency distribution chart', () => {
    cy.contains('Latency Distribution').should('be.visible');
  });

  it('can click a row to select an eval run', () => {
    cy.get('table tbody tr').first().click();
    cy.get('table tbody tr').first().should('have.class', /bg-gray-800/);
  });
});

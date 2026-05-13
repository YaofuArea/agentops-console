describe('Dashboard', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('loads and displays metric cards', () => {
    cy.contains('Active Workflows').should('be.visible');
    cy.contains('Success Rate').should('be.visible');
    cy.contains('Avg Latency').should('be.visible');
    cy.contains('Pending Approvals').should('be.visible');
  });

  it('shows recent runs list', () => {
    cy.contains('Recent Runs').should('be.visible');
    cy.get('[class*="StatusDot"]').should('have.length.greaterThan', 0);
  });

  it('displays run volume chart', () => {
    cy.contains('Run Volume').should('be.visible');
  });

  it('environment badge is visible in header', () => {
    cy.get('header').contains('production').should('be.visible');
  });

  it('can switch environments', () => {
    cy.get('header').find('button').contains('production').click();
    cy.contains('Staging').click();
    cy.get('header').contains('staging').should('be.visible');
  });
});

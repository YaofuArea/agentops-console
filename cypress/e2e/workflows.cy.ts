describe('Workflows', () => {
  beforeEach(() => {
    cy.visit('/workflows');
  });

  it('displays workflow cards', () => {
    cy.contains('Customer Support Agent').should('be.visible');
    cy.contains('Code Review Assistant').should('be.visible');
    cy.contains('Data Extraction Pipeline').should('be.visible');
  });

  it('can search workflows', () => {
    cy.get('input[placeholder="Search workflows..."]').type('Code Review');
    cy.contains('Code Review Assistant').should('be.visible');
    cy.contains('Customer Support Agent').should('not.exist');
  });

  it('shows workflow environment badges', () => {
    cy.contains('production').should('be.visible');
    cy.contains('staging').should('be.visible');
    cy.contains('draft').should('be.visible');
  });

  it('opens workflow editor when clicking a card', () => {
    cy.contains('Customer Support Agent').click();
    cy.url().should('include', '/workflows/wf_001');
    cy.contains('Customer Support Agent').should('be.visible');
  });

  it('workflow editor shows react flow canvas', () => {
    cy.visit('/workflows/wf_001');
    cy.get('.react-flow').should('be.visible');
    cy.get('.react-flow__node').should('have.length.greaterThan', 3);
  });

  it('workflow editor toolbar has action buttons', () => {
    cy.visit('/workflows/wf_001');
    cy.contains('Test Run').should('be.visible');
    cy.contains('Save').should('be.visible');
    cy.contains('Deploy').should('be.visible');
  });
});

// Custom Cypress commands

Cypress.Commands.add('navigateTo', (page: string) => {
  cy.get(`nav a[href="${page}"]`).click();
});

declare global {
  namespace Cypress {
    interface Chainable {
      navigateTo(page: string): Chainable<void>;
    }
  }
}

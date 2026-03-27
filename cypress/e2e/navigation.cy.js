describe('Navigation Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:1234');
  });

  it('should navigate to Card Sets page', () => {
    cy.get('#cardSetPage').click();
    cy.get('.cardPageContainer').should('exist');
    cy.get('.setContainer').should('exist');
  });

  it('should navigate to About page', () => {
    cy.get('#aboutPage').click();
    cy.get('.aboutContainer').should('exist');
    cy.get('h2').should('contain', 'About Study Night');
  });

  it('should navigate to Home page', () => {
    cy.get('#homePage').click();
    cy.get('.homeContainer').should('exist');
    cy.get('h1').should('contain', 'Study Night');
  });
});
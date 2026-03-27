/// <reference types="cypress" />

describe('Form Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:1234');
    cy.get('#cardSetPage').click();
  });

  describe('Create Set Form', () => {
    it('should show error when submitting empty set title', () => {
      cy.get('[data-cy="toggle_form"]').click();
      cy.get('[data-cy="set_form"]').submit();
      cy.get('.error').should('contain', 'TITLE CANNOT BE EMPTY');
    });

    it('should create new set with valid title', () => {
      cy.get('[data-cy="toggle_form"]').click();
      cy.get('#titleInput').type('New Test Set');
      cy.get('[data-cy="set_form"]').submit();
      cy.get('.cardSets').last().should('contain', 'New Test Set');
    });
  });

  describe('Add Card Form', () => {
    it('should show error when submitting empty term or description', () => {
      cy.get('.cardSets').first().click();
      cy.get('[data-cy="toggle_form"]').click();
      cy.get('[data-cy="card_form"]').submit();
      cy.get('.error').should('contain', 'TERM AND DESCRIPTION CANNOT BE EMPTY');
    });

    it('should add new card with valid inputs', () => {
      cy.get('.cardSets').first().click();
      cy.get('[data-cy="toggle_form"]').click();
      cy.get('#termInput').type('New Term');
      cy.get('#descriptionInput').type('New Description');
      cy.get('[data-cy="card_form"]').submit();
      cy.get('.cardContainer').should('exist');
    });
  });
});

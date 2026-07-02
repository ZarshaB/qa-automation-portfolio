describe('template spec', () => {
  beforeEach(() => {
    cy.visit('https://www.kayak.com');
    cy.get('[data-test-destination]').click().type('SFO');
    cy.get('#flight-destination-smarty-input-list li div:nth-child(2)').click();
  })
  it('submits search', () => {
    cy.get('[class$="-submit"] [class*="animation-search"]').click();
  })
  it('checks tracker label text', () => {
    cy.get('[class$="trackerWithCheckLabel"]').should('contain', 'Track prices');
  })
})
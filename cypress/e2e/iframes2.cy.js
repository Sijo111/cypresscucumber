describe('Basic element testing', () => {
    it('Handling element from practice demo page', () => {
        cy.visit('https://qavbox.github.io/demo/',{timeout:20000})
        cy.get('.myhmenu li:nth-child(4) a').should('be.visible').click();
        cy.wait(5000);
        cy.frameLoaded('#Frame1')
        cy.iframe('#Frame1').find('a[href="https://www.selenium.dev/"]').should('be.visible').click()
        
        

    })
})
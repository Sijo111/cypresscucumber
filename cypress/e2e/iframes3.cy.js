describe('Basic element testing', () => {
    it('Handling element from practice demo page', () => {
        cy.visit('https://qavbox.github.io/demo/iframes/',{timeout:20000})
        //cy.get('.myhmenu li:nth-child(4) a').should('be.visible').click();
        cy.wait(5000);
        cy.frameLoaded('#Frame2')
        cy.iframe('#Frame2').find('#frameinput').type('sijo')
        
        

    })
})
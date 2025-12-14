
//for mousehover we can use trigger and invoke
describe('Basic element testing', () => {
    it('Handling element from practice demo page', () => {
        cy.visit('https://seleniumpractise.blogspot.com/2016/08/how-to-perform-mouse-hover-in-selenium.html', { timeout: 20000 })
        cy.get('div .dropbtn').invoke('show')
        cy.contains('TestNG').click({ force: true })
        cy.url().should('include', 'testng')
    })
    it('Handling element from practice demo page', () => {
        cy.visit('https://seleniumpractise.blogspot.com/2016/08/how-to-perform-mouse-hover-in-selenium.html', { timeout: 20000 })
        cy.get('div .dropbtn').trigger('mouseover')
        cy.get('a[href="http://learn-automation.com/testng-tutorials-for-beginners/"]').click({ force: true })
        cy.url().should('include', 'testng')
    })

    it.only('Handling element from practice demo page', () => {
        cy.visit('https://seleniumpractise.blogspot.com/2016/08/how-to-automate-tooltip-in-selenium.html', { timeout: 20000 })
        cy.get('div.tooltip').trigger('mouseover')
        //cy.get('span[class="tooltiptext"]').should('be.visible')
        cy.get('span[class="tooltiptext"]', { force: true }).should('have.text', "Tooltip text")

    })
})
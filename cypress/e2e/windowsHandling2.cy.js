describe('Windows Handling', () => {
    it('Test 1', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/', { timeout: 50000 })
        cy.get('fieldset a#opentab').invoke('removeAttr', 'target').click()
        cy.url().should('include', 'https://www.qaclickacademy.com/', { timeout: 50000 })
        //cy.wait(2000)
        cy.get('#navbarSupportedContent li a', { timeout: 10000 }).should('have.length', 5).each(($element, index) => {

            if ($element.text().includes('Blog')) {
                cy.wrap($element).click()
            }
        })


        cy.url().should('include', 'https://www.qaclickacademy.com/blog/', { timeout: 10000 })

        //cy.go('back')

        


    })
})
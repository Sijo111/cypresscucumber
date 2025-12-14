describe('Windows Handling', () => {
    it.skip('Target element not present in the dom', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/', { timeout: 50000 })
        cy.window().then((win) => {
            cy.stub(win, 'open').callsFake((url) => {
                win.location.href = url

            })
        })

        cy.get('#openwindow').click()


    })

    //below code reference from meta

    it('Target element not present in the dom', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/', { timeout: 50000 })
        cy.window().then((win) => {
            cy.stub(win, 'open').callsFake((url) => {
                win.location.href = url
            })
        })
        cy.get('#openwindow').click()
        cy.url().should('contain', 'https://www.qaclickacademy.com/')
    })
})

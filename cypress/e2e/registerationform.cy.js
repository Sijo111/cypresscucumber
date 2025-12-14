describe('registration form',()=>{
    Cypress.on('uncaught:exception', (err, runnable) => {    
        return false
      })
    it('practice1',()=>{
        cy.visit('https://qavalidation.com/demo-form/',{timeout:50000})
        cy.get('#g4072-fullname').type("Sijo")
        cy.get('#g4072-email').type("sijos3551@gmail.com")
        cy.get('#g4072-phonenumber').type("8861783421")
        cy.get('#g4072-gender').select('Male').should('have.value','Male')
        cy.get('[value="3"]').check().should('be.checked')
        cy.get('input[type="checkbox"]').check(['Functional testing','Automation testing']).should('be.checked')
        cy.get('#g4072-qatools').select('Cypress').should('have.value','Cypress')
        cy.get('#contact-form-comment-g4072-otherdetails').type("All done!")
        cy.get('.wp-block-jetpack-button button[type="submit"]').click()
        cy.get('#contact-form-success-header').should('have.text','Your message has been sent')
    })


})
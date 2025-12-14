describe('Handling webTable3', () => {

    beforeEach('Login', () => {

        cy.visit('https://demo3x.opencartreports.com/admin/index.php');
        cy.get('#input-username').type('demo');
        cy.get('#input-password').type('demo');
        cy.get('[type="submit"]').click();
        cy.get('img[title="OpenCart"]').should('be.visible')
        cy.get('#menu-customer').click()
        cy.get('#menu-customer ul li:first-child').click()

    })

    it('Check number rows and columns', () => {
        cy.get('.table-responsive table thead tr td').should('have.length', 10)
        cy.get('.table-responsive tbody tr').should('have.length', 7)

    })

    describe('Handling webTable3', () => {

        beforeEach('Login', () => {
    
            cy.visit('https://demo3x.opencartreports.com/admin/index.php');
            cy.get('#input-username').type('demo');
            cy.get('#input-password').type('demo');
            cy.get('[type="submit"]').click();
            cy.get('img[title="OpenCart"]').should('be.visible')
            cy.get('#menu-customer').click()
            cy.get('#menu-customer ul li:first-child').click()
    
        })
    
        it('Check number rows and columns', () => {
            cy.get('.table-responsive table thead tr td').should('have.length', 10)
            cy.get('.table-responsive tbody tr').should('have.length', 7)
    
        })
    
        it.only('Click the checkbox for a specific email', () => {
            cy.get('.table-responsive tbody tr').each(($row) => {
                cy.wrap($row).within(() => {
                    cy.get('td').eq(2).then(($column) => { // Assuming email is in the 2nd column (index 1)
                        if ($column.text().trim() === 'test2@test.com') {
                            cy.get('td input[type="checkbox"]').click(); // Directly click the checkbox in the row
                        }
                    })
                })
            })
        })
    })
    

})

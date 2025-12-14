describe('Date Picker', () => {
    Cypress.on('uncaught:exception', (err, runnable) => {    
        return false
      })

      it('validate Date Picking', () => {

        cy.visit('https://demoqa.com/date-picker',{timeout:20000})
        cy.get('input#datePickerMonthYearInput').click()
        cy.get('select[class="react-datepicker__month-select"]').select('11')
        cy.get('select[class="react-datepicker__year-select"]').select('1992')
        cy.get('[class*="react-datepicker__day"]').contains(21).click()
        cy.get('input#datePickerMonthYearInput').should('have.value','12/21/1992')
        

    })
})
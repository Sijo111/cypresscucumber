describe('Drag and Drop', () => {
    Cypress.on('uncaught:exception', (err, runnable) => {    
        return false
      })

      it('validate Drag and Drop1', () => {

        cy.visit('https://demo.automationtesting.in/Static.html')
        cy.get('#angular').drag('[class="col-xs-4 col-xs-offset-2"] #droparea').then((success)=>{
            assert.isTrue(success)
        })

        // it('validate Drag and Drop2', () => {

        //     cy.visit('https://demoqa.com/droppable')
        //     cy.get('#draggable').drag('#droppable').then((success)=>{
        //         assert.isTrue(success)
        //     })

        
        

    })
})


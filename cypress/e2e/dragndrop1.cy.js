describe('Drag and Drop', () => {
    Cypress.on('uncaught:exception', (err, runnable) => {    
        return false
      })

        it('validate Drag and Drop2', () => {

            cy.visit('https://demoqa.com/droppable',{timeout:20000})
            //cy.wait(5000)
            cy.get('#draggable').drag('#droppable',{force:true}).then((success)=>{
                assert.isTrue(success)
            })
        
        

    })
})


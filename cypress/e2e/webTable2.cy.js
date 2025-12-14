describe('Handling WebTable', () => {
    //positve scenario
    it('validate test case 1', () => {
        cy.visit('https://qavbox.github.io/demo/webtable/')

        //fetching table header data
        cy.get('#table01 tr th').should('have.length',4)
        cy.get('#table01 tr th').each(($ele)=>{
           /* cy.wrap($ele).invoke('text').then((text)=>{
                cy.log(text);
             */   
            //Alt shrink method
                //cy.log($ele.text())   
            })
            //no.of rows
            cy.get('#table01 tbody tr').should('have.length',3)

            //fetch specific row data
            cy.get('#table01 tbody tr td').each(($rowData)=>{
                cy.log($rowData.text())
                if($rowData.text()=='QTP'){
                    cy.get('td').eq(0).click()
                    cy.get('td').eq(9).click()
                }
            })

            /*cy.get('#table01 tbody tr').eq(0).within(()=>{
                cy.get('td').each(($rowData)=>{
                    if($rowData.text()=='QTP'){
                        cy.log('QTP Found')
                    }
                    cy.log($rowData.text())
                })
            })*/

            
        })

    })

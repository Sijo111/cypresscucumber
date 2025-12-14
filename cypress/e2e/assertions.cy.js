describe("Assertion demo",()=>{

    it("implicit assertion",()=>{
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")


        cy.url().should('include','orangehrmlive.com')
        cy.url().should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.url().should('contain','orangehrm')

        cy.url().should('include','orangehrmlive.com')
        .should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        .should('contain','orangehrm')

        cy.url().should('include','orangehrmlive.com')
        .and('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        .and('contain','orangehrm')

       cy.title().should('include','OrangeHRM')
       .and('eq',"OrangeHRM").and('contain',"HRM")

       cy.xpath("//a").should('have.length','5')

       cy.get("input[placeholder='Username']").type("Admin")  //provide value into inputbox

       cy.get("input[placeholder='Username']").should('have.value','Admin')

        it("explicit assertion",()=>{
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.get("input[placeholder='Username']").type("Admin")
        cy.get("input[placeholder='Password']").type("Admin")
        cy.get("button[type='submit']").click()
        
        
        let expName="xyz"

        cy.get(".oxd-userdropdown-name").then((x)=>{
            let actNamee=x.text()

            //BDD Style
        expect(actNamee).to.equal(expName)
        expect(actNamee).to.not.equal(expName)

        //TDD Style
        assert.equal(actNamee,expName)

        })

        


       })


    })
})
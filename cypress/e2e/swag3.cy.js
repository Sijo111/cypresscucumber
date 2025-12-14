import LoginPage from "../PAGEOBJECTMODEL/loginpage"
describe('Ecommerce project test', () => {
    var loginpage=new LoginPage()
    let tdata;
    before(()=>{
        cy.fixture('example').then((testdata)=>{
            tdata=testdata;
        })
    })
    it('validate each fuctionality expected', () => {
        cy.visitUrl()
        loginpage.typing(tdata.username)
        loginpage.typingPassword(tdata.password)
        loginpage.clickOnSubmit()
        loginpage.clickAddToCartButton()
        loginpage.clickOnCartIcon()
        cy.verifyCartPage()
        loginpage.verifyaddedProductsIncart()
        loginpage.clickOnCheckoutButton()
        loginpage.enterFirstName('sijo')
        loginpage.enterLastName('seba')
        loginpage.enterPincode(27465)
        loginpage.clickFinishButton()
        loginpage.verifyeachProductPrice()
        loginpage.verifyTotalPrice()

    })
})
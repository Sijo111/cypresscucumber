class LoginPage{
    constructor() {
        this.sum = 0;  // Initialize sum here
    }

    typing(usern){
        cy.get('#user-name').type(usern)
    }

    typingPassword(userp){
        cy.get('#password').type(userp)
    }

    clickOnSubmit(){
        cy.get('#login-button').click()
    }

    clickAddToCartButton(){
        cy.get('#inventory_container .inventory_item').each(($results)=>{
            if($results.text().includes('Backpack')){
                cy.wrap($results).find('[class="btn_primary btn_inventory"]').click()
            }
            if($results.text().includes('Onesie')){
                cy.wrap($results).find('[class="btn_primary btn_inventory"]').click()
            }
            if($results.text().includes('Fleece')){
                cy.wrap($results).find('[class="btn_primary btn_inventory"]').click()
            }

        })
    }

    clickOnCartIcon(){
        cy.get('#shopping_cart_container a').click()
    }

    verifyaddedProductsIncart(){
        cy.get('.cart_item',{timeout:4000}).should('have.length',3)
    }

    clickOnCheckoutButton(){
        cy.get('[class="btn_action checkout_button"]').should('be.visible').click()
    }

    enterFirstName(firstName){
        cy.get('#first-name').type(firstName)
    }

    enterLastName(lastName){
        cy.get('#last-name').type(lastName)
    }

    enterPincode(pin){
        cy.get('#postal-code').type(pin)
    }

    clickFinishButton(){
        cy.get('[type="submit"]').click()
    }

    verifyeachProductPrice(){
        //let sum = 0;
        cy.get('.cart_list .cart_item .inventory_item_price').each(($prices)=>{

            let productprice = $prices.text()
            let splitted = productprice.split('$')
            let takeprice = splitted[1]
            let wholeprice = takeprice.trim()
            this.sum = Number(this.sum)+Number(wholeprice)

        }).then(()=>{
            cy.log(this.sum)

        })
    }

    verifyTotalPrice(){
        cy.get('.summary_subtotal_label').then(($sub)=>{

            let subt = $sub.text()
            let splitted = subt.split('$')
            let takeprice = splitted[1];
            let subtotal = takeprice.trim()
            expect(this.sum).to.eq(Number(subtotal))

        })
    }

}
export default LoginPage;
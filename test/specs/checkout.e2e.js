import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'
import cartPage from '../pageobjects/cart.page.js'
import checkoutPage from '../pageobjects/checkout.page.js'
import { faker } from '@faker-js/faker'
import { URLS, MESSAGES, CREDENTIALS } from '../data/constants.js'

describe('Checkout', () => {

    beforeEach(async () => {
        await loginPage.open()
        await loginPage.login(CREDENTIALS.STANDARD_USER, CREDENTIALS.VALID_PASSWORD)
    })

    it('TC-8: should complete checkout successfully', async () => {
        const itemName = await inventoryPage.firstItemName.getText()
        const itemPriceText = await (await inventoryPage.itemPrices)[0].getText()
        const itemPrice = parseFloat(itemPriceText.replace('$', ''))

        await inventoryPage.addFirstItemToCart()
        await expect(inventoryPage.cartBadge).toHaveText('1')

        await inventoryPage.clickCart()
        await expect(browser).toHaveUrl(expect.stringContaining(URLS.CART))
        await expect(cartPage.cartItems).toBeElementsArrayOfSize(1)
        await expect(cartPage.cartItemName).toHaveText(itemName)

        await checkoutPage.clickCheckout()
        await expect(browser).toHaveUrl(expect.stringContaining(URLS.CHECKOUT_STEP_ONE))

        await checkoutPage.fillFirstName(faker.person.firstName())
        await checkoutPage.fillLastName(faker.person.lastName())
        await checkoutPage.fillPostalCode(faker.location.zipCode())

        await checkoutPage.clickContinue()
        await expect(browser).toHaveUrl(expect.stringContaining(URLS.CHECKOUT_STEP_TWO))
        await expect(checkoutPage.overviewItems).toBeElementsArrayOfSize(1)

        const totalText = await checkoutPage.totalPrice.getText()
        const totalPrice = parseFloat(totalText.replace('Item total: $', ''))
        await expect(totalPrice).toEqual(itemPrice)

        await checkoutPage.clickFinish()
        await expect(browser).toHaveUrl(expect.stringContaining(URLS.CHECKOUT_COMPLETE))
        await expect(checkoutPage.confirmationMessage).toHaveText(MESSAGES.CHECKOUT_COMPLETE)

        await checkoutPage.clickBackHome()
        await expect(browser).toHaveUrl(expect.stringContaining(URLS.INVENTORY))
        await expect(inventoryPage.inventoryList[0]).toBeDisplayed()
        await expect(inventoryPage.cartBadge).not.toBeDisplayed()
    })

    it('TC-9: should not allow checkout with empty cart', async () => {
        await inventoryPage.clickCart()
        await expect(browser).toHaveUrl(expect.stringContaining(URLS.CART))
        await expect(cartPage.cartItems).toBeElementsArrayOfSize(0)

        await checkoutPage.clickCheckout()
        await expect(browser).toHaveUrl(expect.stringContaining(URLS.CART))
        await expect(checkoutPage.errorMessage).toBeDisplayed()
        await expect(checkoutPage.errorMessage).toHaveText(MESSAGES.ERROR_CART_EMPTY)
    })

    it('TC-12: should show error when First Name is empty', async () => {
        await inventoryPage.addFirstItemToCart()
        await inventoryPage.clickCart()
        await checkoutPage.clickCheckout()
        await expect(browser).toHaveUrl(expect.stringContaining(URLS.CHECKOUT_STEP_ONE))

        await checkoutPage.fillLastName(faker.person.lastName())
        await checkoutPage.fillPostalCode(faker.location.zipCode())
        await checkoutPage.clickContinue()

        await expect(checkoutPage.errorMessage).toBeDisplayed()
        await expect(checkoutPage.errorMessage).toHaveText(MESSAGES.ERROR_FIRST_NAME_REQUIRED)
    })

    it('TC-13: should show error when Last Name is empty', async () => {
        await inventoryPage.addFirstItemToCart()
        await inventoryPage.clickCart()
        await checkoutPage.clickCheckout()
        await expect(browser).toHaveUrl(expect.stringContaining(URLS.CHECKOUT_STEP_ONE))

        await checkoutPage.fillFirstName(faker.person.firstName())
        await checkoutPage.fillPostalCode(faker.location.zipCode())
        await checkoutPage.clickContinue()

        await expect(checkoutPage.errorMessage).toBeDisplayed()
        await expect(checkoutPage.errorMessage).toHaveText(MESSAGES.ERROR_LAST_NAME_REQUIRED)
    })

    it('TC-14: should show error when Postal Code is empty', async () => {
        await inventoryPage.addFirstItemToCart()
        await inventoryPage.clickCart()
        await checkoutPage.clickCheckout()
        await expect(browser).toHaveUrl(expect.stringContaining(URLS.CHECKOUT_STEP_ONE))

        await checkoutPage.fillFirstName(faker.person.firstName())
        await checkoutPage.fillLastName(faker.person.lastName())
        await checkoutPage.clickContinue()

        await expect(checkoutPage.errorMessage).toBeDisplayed()
        await expect(checkoutPage.errorMessage).toHaveText(MESSAGES.ERROR_POSTAL_CODE_REQUIRED)
    })
})
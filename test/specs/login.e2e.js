import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'
import { URLS, MESSAGES, CREDENTIALS } from '../data/constants.js'

describe('Login', () => {

    beforeEach(async () => {
        await loginPage.open()
    })

    it('TC-1: should login with valid credentials', async () => {
        await loginPage.login(CREDENTIALS.STANDARD_USER, CREDENTIALS.VALID_PASSWORD)

        await expect(browser).toHaveUrl(expect.stringContaining(URLS.INVENTORY))
        await expect(inventoryPage.inventoryList[0]).toBeDisplayed()
        await expect(inventoryPage.cartIcon).toBeDisplayed()
    })

    it('TC-2: should show error with invalid password', async () => {
        await loginPage.login(CREDENTIALS.STANDARD_USER, CREDENTIALS.INVALID_PASSWORD)

        await expect(loginPage.inputUsername).toHaveAttr('class', expect.stringContaining('error'))
        await expect(loginPage.inputPassword).toHaveAttr('class', expect.stringContaining('error'))
        await expect(loginPage.errorMessage).toBeDisplayed()
        await expect(loginPage.errorMessage).toHaveText(MESSAGES.ERROR_INVALID_CREDENTIALS)
    })

    it('TC-3: should show error for locked out user', async () => {
        await loginPage.login(CREDENTIALS.LOCKED_OUT_USER, CREDENTIALS.VALID_PASSWORD)

        await expect(loginPage.inputUsername).toHaveAttr('class', expect.stringContaining('error'))
        await expect(loginPage.inputPassword).toHaveAttr('class', expect.stringContaining('error'))
        await expect(loginPage.errorMessage).toBeDisplayed()
        await expect(loginPage.errorMessage).toHaveText(MESSAGES.ERROR_LOCKED_OUT)
    })

    it('TC-10: should show error when fields are empty', async () => {
        await loginPage.clickLogin()

        await expect(loginPage.inputUsername).toHaveAttr('class', expect.stringContaining('error'))
        await expect(loginPage.inputPassword).toHaveAttr('class', expect.stringContaining('error'))
        await expect(loginPage.errorMessage).toBeDisplayed()
        await expect(loginPage.errorMessage).toHaveText(MESSAGES.ERROR_USERNAME_REQUIRED)
    })

    it('TC-11: should show error with invalid username', async () => {
        await loginPage.login(CREDENTIALS.INVALID_USER, CREDENTIALS.VALID_PASSWORD)

        await expect(loginPage.inputUsername).toHaveAttr('class', expect.stringContaining('error'))
        await expect(loginPage.inputPassword).toHaveAttr('class', expect.stringContaining('error'))
        await expect(loginPage.errorMessage).toBeDisplayed()
        await expect(loginPage.errorMessage).toHaveText(MESSAGES.ERROR_INVALID_CREDENTIALS)
    })
})
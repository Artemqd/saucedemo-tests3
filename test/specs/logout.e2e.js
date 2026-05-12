import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'
import { URLS, CREDENTIALS } from '../data/constants.js'

describe('Logout', () => {

    beforeEach(async () => {
        await loginPage.open()
        await loginPage.login(CREDENTIALS.STANDARD_USER, CREDENTIALS.VALID_PASSWORD)
    })

    it('TC-4: should logout successfully', async () => {
        await inventoryPage.clickBurgerMenu()

        await expect(inventoryPage.menuItems).toBeElementsArrayOfSize(4)

        await inventoryPage.clickLogout()

        await expect(browser).toHaveUrl(expect.stringContaining(URLS.BASE))
        await expect(loginPage.inputUsername).toHaveValue('')
        await expect(loginPage.inputPassword).toHaveValue('')
    })
})
import loginPage from '../pageobjects/login.page.js'
import footerPage from '../pageobjects/footer.page.js'
import { CREDENTIALS } from '../data/constants.js'

describe('Social Media Links', () => {

    beforeEach(async () => {
        await loginPage.open()
        await loginPage.login(CREDENTIALS.STANDARD_USER, CREDENTIALS.VALID_PASSWORD)
    })

    const socialLinks = [
        { name: 'Twitter', open: () => footerPage.openTwitter(), urlPattern: /twitter\.com|x\.com/ },
        { name: 'Facebook', open: () => footerPage.openFacebook(), urlPattern: /facebook\.com/ },
        { name: 'LinkedIn', open: () => footerPage.openLinkedin(), urlPattern: /linkedin\.com/ }
    ]

    for (const { name, open, urlPattern } of socialLinks) {
        it(`TC-7: should open ${name} on a new tab`, async () => {

            await open()

            await browser.waitUntil(
                async () => (await browser.getWindowHandles()).length > 1,
                { timeout: 5000, timeoutMsg: 'New tab did not open' }
            )

            const handles = await browser.getWindowHandles()
            await browser.switchToWindow(handles[1])

            const url = await browser.getUrl()
            await expect(url).toMatch(urlPattern)

            await browser.closeWindow()
            await browser.switchToWindow(handles[0])
        })
    }
})
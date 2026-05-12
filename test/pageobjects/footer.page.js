import Page from './page.js'

class FooterPage extends Page {

    get twitterIcon () {
        return $('[data-test="social-twitter"]')
    }

    get facebookIcon () {
        return $('[data-test="social-facebook"]')
    }

    get linkedinIcon () {
        return $('[data-test="social-linkedin"]')
    }

    async openTwitter () {
        await this.twitterIcon.click()
    }

    async openFacebook () {
        await this.facebookIcon.click()
    }

    async openLinkedin () {
        await this.linkedinIcon.click()
    }
}

const footerPage = new FooterPage()
export default footerPage
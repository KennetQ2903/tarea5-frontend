import assert from 'assert'
import {By,Builder,Key,until} from 'selenium-webdriver'

const driver=new Builder().forBrowser('chrome').build()

driver
    .navigate()
    .to('http://localhost:4321')
    .then(async () => {
        let usernameInput=await driver.findElement(By.id("username"))
        let passwordInput=await driver.findElement(By.id("password"))

        await usernameInput.sendKeys("kennetquiroz@gmail.com")
        await passwordInput.sendKeys("Test123!",Key.RETURN)

        await driver.wait(until.urlContains("/home"),5000)

        const title=await driver.getTitle()

        console.log('Page Title:',title)

        assert.equal(title,'Home')
    })
    .finally(async () => {
        await driver.quit()
    })

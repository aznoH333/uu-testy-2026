
import {Builder, Browser } from 'selenium-webdriver';

export async function test4() {

	// placeholder code
	let driver = await new Builder().forbrowser(Browser.CHROME).build()
	try {
		await driver.get('https://www.selenium.dev')
		console.log(await driver.getTitle())
	} finally {
		await driver.quit()
	}
	
}

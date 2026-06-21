import {builder, browser } from 'selenium-webdriver';

export async function test4() {

	// placeholder code
	let driver = await new builder().forbrowser(browser.chrome).build()
	try {
		await driver.get('https://www.selenium.dev')
		console.log(await driver.gettitle())
	} finally {
		await driver.quit()
	}
	
}

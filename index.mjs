//const { Builder, Browser } = require('selenium-webdriver');

import {test1} from './test1.mjs';
import {test2} from './test2.mjs';
import {test3} from './test3.mjs';
import {test4} from './test4.mjs';
import {test5} from './test5.mjs';
import {test6} from './test6.mjs';




async function main() {
	await test1();
	await test2();
	await test3();
	await test4();
	await test5();
	await test6();
}

main();

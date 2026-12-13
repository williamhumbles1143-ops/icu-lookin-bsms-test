const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const path=require('node:path');
const root=process.env.ICU_SOURCE_ROOT||path.resolve(__dirname,'../sources');
test('opening screen reveals full Welcome and restores interaction',async({page})=>{
 // Isolated component harness: no production HTML, credentials or network.
 await page.route('**/*',route=>route.abort());
 await page.setContent('<div id="icuOpening"><img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"><div class="icu-opening-welcome" style="visibility:hidden"><span style="clip-path:inset(0 100% 0 0)">Welcome</span></div></div><main><button id="book">Book</button></main>');
 await page.addScriptTag({path:path.join(root,'client/assets/client-opening.js')});
 await expect(page.locator('main')).toHaveJSProperty('inert',true);
 await expect(page.locator('.icu-opening-welcome')).toBeVisible({timeout:4500});
 await expect(page.locator('.icu-opening-welcome span')).toHaveCSS('clip-path','none',{timeout:4500});
 await expect(page.locator('#icuOpening')).toHaveCount(0,{timeout:6500});
 await expect(page.locator('main')).toHaveJSProperty('inert',false);
 await page.locator('#book').click();
});
test('opening screen recovers from failed logo',async({page})=>{
 await page.route('**/*',route=>route.abort());
 await page.setContent('<div id="icuOpening"><img src="https://invalid.example/logo.png"><div class="icu-opening-welcome"><span>Welcome</span></div></div><main>Booking</main>');
 await page.addScriptTag({path:path.join(root,'client/assets/client-opening.js')});
 await expect(page.locator('#icuOpening')).toHaveCount(0,{timeout:10000});
 await expect(page.locator('main')).toHaveJSProperty('inert',false);
});

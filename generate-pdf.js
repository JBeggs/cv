// Generates Jody_Beggs_CV.pdf from cv.html using its print stylesheet (A4, margins set in CSS @page).
// Serve the folder first (npm run dev) so web fonts load, or it falls back to the bundled font.
const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    const url = process.env.CV_URL || 'file://' + path.resolve(__dirname, 'cv.html');
    await page.goto(url, { waitUntil: 'networkidle0' });
    await page.evaluateHandle('document.fonts.ready');
    await page.emulateMediaType('print');
    await page.pdf({
        path: 'Jody_Beggs_CV.pdf',
        preferCSSPageSize: true,
        printBackground: true
    });
    await browser.close();
    console.log('PDF generated successfully!');
})();

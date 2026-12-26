# SmartFill — local OCR review
An independent Chrome Manifest V3 prototype by Norah Almarri. A generated supply slip replaces real documents. No customer data, employer code, screenshots or form mappings are included.

![smartfill-demo walkthrough](preview.png)

## Try it
1. With Node.js 20+ installed, run `npm ci --ignore-scripts` then `npm run build`.
2. Open chrome://extensions, enable Developer mode and choose Load unpacked. Select dist and click the SmartFill extension icon.
3. Click Extract text. Change 24 to 25 and try approving. Restore 24 and approve again.

## Design
Tesseract.js performs English OCR locally in a worker. The parser maps three labels to editable fields. Confidence is for the entire image. Amber checks compare against known sample values, not a production validation model. The extension requests no host permissions, does not inspect browser tabs and never sends form values. Reset discards the preview.

Dependencies are fetched during installation only. The generated build is for local testing. See package-lock.json for dependency versions.

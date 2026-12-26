const fs = require('node:fs')
fs.mkdirSync('dist',{recursive:true})
for (const file of ['index.html','style.css','manifest.json','open.js','app.js']) fs.copyFileSync(file,'dist/'+file)
for (const [dir,files] of Object.entries({
 'tesseract.js/dist':['tesseract.min.js','worker.min.js'],
 'tesseract.js-core':['tesseract-core-lstm.wasm.js'],
 '@tesseract.js-data/eng/4.0.0_best_int':['eng.traineddata.gz']
})) for (const file of files) fs.copyFileSync('node_modules/'+dir+'/'+file,'dist/'+file)

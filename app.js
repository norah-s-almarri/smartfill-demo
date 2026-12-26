const $ = id => document.getElementById(id)
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
ctx.fillStyle = '#fcfaf1'
ctx.fillRect(0,0,740,340)
ctx.font = 'bold 46px Arial'
ctx.fillStyle = '#182535'
const sample = ['Notebooks','24','Studio']
const labels = ['Item','Quantity','Team']
labels.forEach((key,i)=>ctx.fillText(key+': '+sample[i],48,94+i*90))
const fields = [...document.querySelectorAll('input')]
$('reset').onclick = () => location.reload()
$('scan').onclick = async () => {
  $('scan').disabled = true
  $('status').textContent = 'Reading image locally…'
  let worker
  try {
    const local = path => new URL(path,location.href).href
    worker = await Tesseract.createWorker('eng',1,{
      workerPath:local('worker.min.js'),workerBlobURL:false,
      corePath:local('tesseract-core-lstm.wasm.js'),langPath:local('.'),cacheMethod:'none'
    })
    const {data} = await worker.recognize(canvas)
    fields.forEach((field,i)=>{
      const line = data.text.split('\n').find(s=>s.toLowerCase().startsWith(labels[i].toLowerCase()))
      field.value = line ? line.slice(labels[i].length).replace(/^[\s:]+/,'') : ''
      field.readOnly = false
      field.oninput = () => {
        field.classList.toggle('review',field.value!==sample[i])
        $('result').textContent = ''
      }
      field.oninput()
    })
    $('status').textContent = 'OCR confidence '+Math.round(data.confidence)+'%. Check all fields. Amber marks a mismatch with the sample.'
    $('approve').disabled = false
  } catch {
    $('status').textContent = 'Could not read the image. Check the local build and retry.'
    $('scan').disabled = false
  } finally {if(worker) await worker.terminate()}
}
document.querySelector('form').onsubmit = event => {
  event.preventDefault()
  $('result').textContent = fields.every((field,i)=>field.value===sample[i]) ? 'Verified · Preview approved' : 'Correct the highlighted fields first.'
}

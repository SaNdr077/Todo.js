const btn = document.getElementById('btn')
const created = document.getElementById('created')
const text = document.getElementById('text')

btn.addEventListener('click', (e)=>{
    e.preventDefault()
    const paragrap = document.createElement('p')
    paragrap.textContent = text.value
    paragrap.style.fontSize = '2rem'
    paragrap.style. color = 'red'
    created.append(paragrap)
    text.value = ''
})
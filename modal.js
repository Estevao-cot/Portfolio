let btn = document.getElementById("btn")
let modal = document.getElementById("modal")
let fechar = document.getElementById("fechar")

btn.addEventListener('click',()=>{
modal.showModal()
})

fechar.addEventListener('click',()=>{
modal.close()
})

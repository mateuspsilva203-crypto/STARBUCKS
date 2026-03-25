
let circulo= document.querySelector(".circulo")
let imagem = document.querySelector(".starbucks")
console.log(imagem)

function trocarcor(cor){
    circulo.style.background = cor
}
    
function trocaimagem(img){
    imagem.src = img
}
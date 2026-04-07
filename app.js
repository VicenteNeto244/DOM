// let section = document.querySelector("#identificador")
// section.classList.add("oiSom")


// let body = document.querySelector("body")
// body.classList.add("Testando")

// //Removendo classes 
// section.classList.remove("oiSom")
// body.classList.remove("Testando")

// // Escrevendo dentro de tags 
// let h1 = document.querySelector("#titulo")
// h1.innerText =
// // "Aprenda a sonegar imposto com:"


// // //Criando TAGS 
// // section.innerHTML += `
// // <h2> Alguma coisa </h2>

// // // `
// // let section = document.querySelector
// // ("identificador")
// // section.innerHTML += ``

// //Criando tags 

// let div = document.createElement("div")
// body.appendChild(div)
// function alterarTexto(){
//     let p = document.querySelector("#texto")
//     if(p.textContent === "Texto original"){
//         p.innerText = "Texto alterado"
//         return
//     }
//     p.innerText ="Texto original"
// // }
// function alterarClasse (){
//     let div = document.querySelector(".box")
//     div.classList.add("ativo")
// }
function listaDeAfazeres(){
    let input = document.querySelector(".input-produto").value 
    let ul= document.querySelector(".lista-produtos")
    ul.innerHTML += `<li>${input.value}</li>`
    input.innerText = ""
}


const pokemon_img = document.getElementById("pokemon_image")
const pokemon_number = document.getElementById("pokemon_number")
const pokemon_name = document.getElementById("pokemon_name")

const input_search = document.getElementById("input_search")
const btn_search = document.getElementById("btn-search") //por que variavel nao colocamos com ifen

const btn_prev = document.getElementById("btn-prev")
const btn_next = document.getElementById("btn-next")

let searchPokemon = 0

fetch("https://pokeapi.co/api/v2/pokemon/ditto")

.then((res)=>res.json()) //trata a API como objeto java Script
.then((data)=>{console.log(data.sprites.versions["generation-v"]["black-white"]["animated"]["front_default"])
    pokemon_name.innerText = data.name
    pokemon_number.innerText = data.id
    pokemon_img.src = data.sprites.versions["generation-v"]["black-white"]["animated"]["front_default"]
})

function renderpokemon(pokemon){          //o renderpokemon ele rederiza depois que colocar o input search valu(depois que ele achar o valor digitado) por causa do event criado,E depois disso ele puxa o Parametro Pokemon pra achar o Pokemon e rederizar
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)       //Criou um parametro no link, esse parametro ta ligado ao btnsearch que vai puxar o valor colocado,e com esse valor ele vai procurar no link  o que eu pedi nas variaveis criadas

.then((res)=>res.json()) //trata a API como objeto java Script
.then((data)=>{console.log(data.sprites.versions["generation-v"]["black-white"]["animated"]["front_default"]) //tras uma sprite do pokemon
    pokemon_name.innerText = data.name   //tras o nome
    pokemon_number.innerText = data.id    //tras o numero
    pokemon_img.src = data.sprites.versions["generation-v"]["black-white"]["animated"]["front_default"]    //tras a imagem da sprite do pokemon
    searchPokemon = data.id       //procurar o pokemon por id
})

}
btn_search.addEventListener(`click`,function(e){  //é a mesma coisa de event
    e.preventDefault()   //para nao recarregar a pagina
    renderpokemon(input_search.value) //faz com que quando escreva no input, aparece o valor digitado
})

btn_next.addEventListener(`click`,()=>{
        if(searchPokemon <= 1024 ){ 
    searchPokemon++       //Faz com que a cada click aumenta +1 pokemon
    renderpokemon(searchPokemon)   
}       //Ele redenriza um pokemon
})

btn_prev.addEventListener(`click`,()=>{
    if(searchPokemon > 1){                  //faz com que ele nao aumente -1 infinito quando chegar em 0
        searchPokemon--
    renderpokemon(searchPokemon)
}
})

renderpokemon(1)   //inicia a pokedex no bulbasaur


async function perguntarIA(texto){

const resposta = await fetch(

"/api/openai",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

prompt:texto

})

}


);


const dados =
await resposta.json();


return dados;


}

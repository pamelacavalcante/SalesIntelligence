
const API_KEY = "";



async function buscarLeads(){


const response = await fetch(


"URL DA API",

{

method:"GET",

headers:{

Authorization:

`Bearer ${API_KEY}`

}

}


);


const data =
await response.json();

console.log(data);


}



buscarLeads();

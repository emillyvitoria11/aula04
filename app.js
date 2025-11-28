const enderecoUsuario = {
    rua: document.querySelector('#rua'),
    bairro: document.querySelector('#bairro'),
    cidade: document.querySelector('#cidade'),
    estado: document.querySelector('#estado'),
    cep: "06170470"
}

async function consultaCEP (cep){
const url = await fetch (`https://viacep.com.br/ws/${cep}/json/`)
const resposta = await url.json();
// variavel do tipo objeto para receber os dados do CEP do usuario

console.log(resposta)
// return resposta 
}
consultaCEP(enderecoUsuario.cep)

















async function Bossfetch() {
    try{
        const nomeDoBoss = document.getElementById('boss').value;
        const retorno = await fetch(`https://eldenring.fanapis.com/api/bosses?name=${nomeDoBoss}`);
        const dados = await retorno.json();
        document.getElementById('nome').innerText = `${dados.data[0].name}`;
        document.getElementById('imagem').src = `${dados.data[0].image}`;
        document.getElementById('desc').innerText = `${dados.data[0].description}`;
    }
    catch(erro){
        console.log(erro);
    }
}
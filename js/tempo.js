document.querySelector("#buscar").addEventListener("click", buscar);


function buscar(event) {
    event.preventDefault();
    const cidade = document.querySelector("#cidade");
    const temperatura = document.querySelector("#temperatura");
    const imagem = document.querySelector("#imagem");
    const condicao = document.querySelector("#condicao");
    const umidade = document.querySelector("#umidade");
    const key = '34e85b967493c4a10760680c743e5e40'
    const nomeCidade= cidade.value.trim();

    if (!nomeCidade) {
        alert("Por favor, digite o nome de uma cidade!");
        return;
    }


    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${nomeCidade}&appid=${key}&lang=pt_br&units=metric`)
        .then((response) => response.json())
        .then((data) => {

            temperatura.value = data.main.temp;
            condicao.value = data.weather[0].description;
            umidade.value = data.main.humidity ;
        });



}
botao.addEventListener('click', function() {
   document.getElementById('imagem').style.display = 'block';
    imagem.classList.toggle('hidden');
  });
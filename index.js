document.querySelector("#buscar").addEventListener("click", async () => {
  const cidade = document.querySelector(".cidade-input").value;
  const key = "e10fc59043a30c769b8f0c8d998691e9";
  const api = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`;

  try {
    const resposta = await fetch(api);
    const dadosTempo = await resposta.json();

    console.log(dadosTempo);
    document.querySelector(".cidade").innerHTML = `Tempo em ${dadosTempo.name}`;
    document.querySelector(".temperatura").innerHTML = `Atual ${Math.floor(dadosTempo.main.temp)}°C Max ${Math.floor(dadosTempo.main.temp_max)}°C`;
    document.querySelector('.info-previsao').innerHTML = `${dadosTempo.weather[0].description}`
    document.querySelector('.info-humidade').innerHTML = `Umidade ${dadosTempo.main.humidity}% Vento ${dadosTempo.wind.gust} km/h`
    document.querySelector('.img-previsao').src=`https://openweathermap.org/img/wn/${dadosTempo.weather[0].icon}.png`
  } catch (erro) {
    console.error(`Erro ao buscar dados: ${erro}`);
  }
});

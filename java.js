//data
function AtualizarRelogio() {
  const agora = new Date();
  const diaSemana = agora.getDay();
  const dia = agora.getDate();
  let nomeDia;
  if (diaSemana === 0) {
    nomeDia = "Domingo";
  } else if (diaSemana === 1) {
    nomeDia = "Segunda-feira";
  } else if (diaSemana === 2) {
    nomeDia = "Terça-feira";
  } else if (diaSemana === 3) {
    nomeDia = "Quarta-feira";
  } else if (diaSemana === 4) {
    nomeDia = "Quinta-feira";
  } else if (diaSemana === 5) {
    nomeDia = "Sexta-feira";
  } else if (diaSemana === 6) {
    nomeDia = "Sábado";
  }
  const mes = agora.getMonth() + 1;
  const ano = agora.getFullYear();
  const hora = agora.getHours().toString().padStart(2, "0");
  const minutos = agora.getMinutes().toString().padStart(2, "0");

  const dataCompleta = dia + "/" + mes + "/" + ano;

  const horaCompleta = hora + ":" + minutos;

  document.getElementById("data").innerHTML = dataCompleta;

  document.getElementById("hora").innerHTML = horaCompleta;
  document.getElementById("diaSemana").innerHTML = nomeDia;
}

AtualizarRelogio();

setInterval(AtualizarRelogio, 1000);

/*!
* Start Bootstrap - Small Business v5.0.6 (https://startbootstrap.com/template/small-business)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-small-business/blob/master/LICENSE)
*/

document.addEventListener("DOMContentLoaded", () => {
  const btnPan = document.getElementById("btn-pan");
  if (btnPan) {
    btnPan.addEventListener("click", () => {
      const dia = Number(document.getElementById("dia").value);
      const mes = Number(document.getElementById("mes").value);
      const resPan = document.getElementById("res-pan");
      let pan = "";

      switch (mes) {
        case 1:
          pan = dia < 20 ? "Concha - Dulce y clásica" : "Cuerno - Con carácter";
          break;
        case 2:
          pan = dia < 19 ? "Dona - Divertida" : "Pan de Muerto - Especial";
          break;
        case 3:
          pan = dia < 21 ? "Bolillo - Confiable" : "Oreja - Con estilo";
          break;
        case 4:
          pan = dia < 20 ? "Mantecada - Tierna" : "Beso - Romántica";
          break;
        case 5:
          pan = dia < 21 ? "Cochito - Con personalidad" : "Pastel - La estrella";
          break;
        case 6:
          pan = dia < 21 ? "Telera - Tranquila" : "Polvorón - Risueña";
          break;
        case 7:
          pan = dia < 23 ? "Concha de Chocolate - La favorita" : "Cuernito Relleno - Con sorpresa";
          break;
        case 8:
          pan = dia < 23 ? "Pan de Elote - Diferente" : "Baguette - Elegante";
          break;
        case 9:
          pan = dia < 23 ? "Galleta - Adictiva" : "Empanada - Con secreto";
          break;
        case 10:
          pan = dia < 23 ? "Rosca - Compartida" : "Churro - Con chispa";
          break;
        case 11:
          pan = dia < 22 ? "Pan de Muerto - Misteriosa" : "Concha de Vainilla - Buen corazón";
          break;
        case 12:
          pan = dia < 22 ? "Buñuelo - Fiestero" : "Rosca de Reyes - Une a la familia";
          break;
        default:
          if (resPan) {
            resPan.textContent = "Escribe un mes del 1 al 12";
          }
          return;
      }

      if (resPan) {
        resPan.textContent = "¡Eres " + pan + "!";
      }
    });
  }

  const btnTriviaConcha = document.getElementById("btn-trivia-concha");
  const btnTriviaBolillo = document.getElementById("btn-trivia-bolillo");
  const btnTriviaDona = document.getElementById("btn-trivia-dona");
  const resTrivia = document.getElementById("res-trivia");

  if (btnTriviaConcha && resTrivia) {
    btnTriviaConcha.addEventListener("click", () => {
      resTrivia.textContent = "¡Correcto! La Concha es la favorita de todos.";
    });
  }
  if (btnTriviaBolillo && resTrivia) {
    btnTriviaBolillo.addEventListener("click", () => {
      resTrivia.textContent = "Casi... El Bolillo es rico, pero no es el más vendido. Intenta otra vez.";
    });
  }
  if (btnTriviaDona && resTrivia) {
    btnTriviaDona.addEventListener("click", () => {
      resTrivia.textContent = "Casi... La Dona es de las favoritas de los niños, pero no es la #1. Intenta otra vez.";
    });
  }

  const btnDulce = document.getElementById("btn-dulce");
  const btnSalado = document.getElementById("btn-salado");
  const resTeam = document.getElementById("res-team");

  if (btnDulce && resTeam) {
    btnDulce.addEventListener("click", () => {
      resTeam.textContent = "¡Eres Team Dulce! Te recomendamos: Concha, Dona y Pastel.";
    });
  }
  if (btnSalado && resTeam) {
    btnSalado.addEventListener("click", () => {
      resTeam.textContent = "¡Eres Team Salado! Te recomendamos: Bolillo, Telera y Baguette.";
    });
  }
});
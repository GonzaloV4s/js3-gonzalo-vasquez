
const azul = document.getElementById("azul");
const rojo = document.getElementById("rojo");
const verde = document.getElementById("verde");
const amarillo = document.getElementById("amarillo");

azul.addEventListener("click", function() {
  azul.style.backgroundColor = "black";
});

rojo.addEventListener("click", function() {
  rojo.style.backgroundColor = "black";
});

verde.addEventListener("click", function() {
  verde.style.backgroundColor = "black";
});

amarillo.addEventListener("click", function() {
  amarillo.style.backgroundColor = "black";
});


let colorActual = "";

document.addEventListener("keydown", function(event) {
  const keyDiv = document.getElementById("key");


  if (event.key === "a") {
    colorActual = "pink";
    keyDiv.style.backgroundColor = colorActual;
  } else if (event.key === "s") {
    colorActual = "orange";
    keyDiv.style.backgroundColor = colorActual;
  } else if (event.key === "d") {
    colorActual = "lightblue";
    keyDiv.style.backgroundColor = colorActual;
  }


  if (event.key === "q") {
    const nuevo = document.createElement("div");
    nuevo.style.width = "200px";
    nuevo.style.height = "200px";
    nuevo.style.backgroundColor = "purple";
    nuevo.style.display = "inline-block";
    document.body.appendChild(nuevo);
  } else if (event.key === "w") {
    const nuevo = document.createElement("div");
    nuevo.style.width = "200px";
    nuevo.style.height = "200px";
    nuevo.style.backgroundColor = "gray";
    nuevo.style.display = "inline-block";
    document.body.appendChild(nuevo);
  } else if (event.key === "e") {
    const nuevo = document.createElement("div");
    nuevo.style.width = "200px";
    nuevo.style.height = "200px";
    nuevo.style.backgroundColor = "brown";
    nuevo.style.display = "inline-block";
    document.body.appendChild(nuevo);
  }
});

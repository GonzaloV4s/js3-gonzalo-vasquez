const pintar = (elemento, color = "green", textoColor = "white") => {
  elemento.style.backgroundColor = color;
  elemento.style.color = textoColor;
};

const ele = document.getElementById("ele1");

pintar(ele);

ele.addEventListener("click", () => {
  if (ele.style.backgroundColor === "yellow") {
    pintar(ele);
  } else {
    pintar(ele, "yellow", "black");
  }
});
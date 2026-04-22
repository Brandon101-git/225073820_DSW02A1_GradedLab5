function blendSurname() {
  const userSurname = document.getElementById("surname").value;
  const fontchosen = document.getElementById("font").value;
  const textcolor = document.getElementById("color").value;
  const sizeOfLetter = document.getElementById("fontsize").value + "px";
  const layout = document.querySelector('input[name="pos"]:checked').value;

  const output = document.getElementById("output");
  output.innerHTML = "";

  
  [...userSurname].forEach((letter, index) => {
    const char = document.createElement("span");
    char.textContent = letter;
    char.style.fontFamily = fontchosen;
    char.style.color = textcolor;
    char.style.fontSize = sizeOfLetter;
    char.style.position = "absolute";

    if (layout === "seq") {
      char.style.left = (19 * (index + 1)) + "px";
      char.style.top = (19 * (index + 1)) + "px";
    } else if (layout === "rev") {
      char.style.left = (19 * (userSurname.length - index)) + "px";
      char.style.top = (19 * (userSurname.length - index)) + "px";
    } else if (layout === "rand") {
      char.style.left = Math.floor(Math.random() * 350) + "px";
      char.style.top = Math.floor(Math.random() * 150) + "px";
    }

    output.appendChild(char);
  });
}

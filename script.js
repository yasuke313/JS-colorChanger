let myButton = document.getElementById("colorChanger");
let myBox = document.getElementById("box");

let colors = [
  "red",
  "blue",
  "green",
  "yellow",
  "pink",
  "orange",
  "gray",
  "cyan",
  "brown",
  "purple",
];

function getRandomColor() {
  let i = 0;
  i = Math.floor(Math.random() * colors.length); 
  return colors[i];
}
  myButton.addEventListener("click", (e) => {
    e.preventDefault();
    myBox.style.backgroundColor = getRandomColor();

  });



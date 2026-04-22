const brand = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

const model_type = [
  { name: "Mustang", type: "Cars", make: "Ford", img: "Ford Mustang.jpg" },
  { name: "G63", type: "Sports", make: "Benz", img: "G63.jpg" },
  { name: "GD6", type: "Van", make: "Toyota", img: "Hilux GD6.jpg" },
  { name: "RS3", type: "Sports", make: "Audi", img: "Audi rs3.jpg" },

  //My fav cars
    { name: "325i", type: "Sports", make: "BMW", img: "BMW 325i.jpg" },
    { name: "Golf", type: "Hatchback", make: "VW", img: "GTI Golf 8.jpg" }

];

let correct = 0;
let total = 0;
let currentCar = null;

function TheGame() {

  const select = document.getElementById("create-list");
  brand.forEach(create => {
    const option = document.createElement("option");
    option.value = create;
    option.textContent = create;
    select.appendChild(option);
  });


  showRandomCar();
  document.getElementById("guess-btn").classList.remove("disabled");
}

function showRandomCar() {
  currentCar = model_type[Math.floor(Math.random() * model_type.length)];
  document.getElementById("car-name").textContent = currentCar.name;
  document.getElementById("car-type").textContent = currentCar.type;
  const img = document.getElementById("car-img");
  img.src = currentCar.img;
  img.classList.remove("hidden");
}

function makeGuess() {
  const selected = document.getElementById("create-list").value;
  total++;
  if (selected === currentCar.make) {
    correct++;
  }
  document.getElementById("correct").textContent = correct;
  document.getElementById("total").textContent = total;
  showRandomCar();
}

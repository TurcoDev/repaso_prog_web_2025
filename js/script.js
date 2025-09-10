

const animales = ["mapache.jpeg", "pollito.jpeg", "tigre.jpeg", "suricata.jpeg"];

function mostrarAnimal() {
  const animal = document.getElementById("animal");
  animal.src = "img/" + animales[1];
  animal.classList.add("imagen");
}

function mostrarAnimales(){
  for (let index = 0; index < 4; index++) {
    console.log(animales[index]);
    document.body.innerHTML += '<img class="imagen" src="img/' + animales[index] + '" alt="">'
  }
}

function mostrarAnimalPosicion(){
  let posicion = prompt("Ingrese una posicion del animal");
  console.log(animales[posicion]);
  const contenedorAnimales = document.getElementById("animales");
  contenedorAnimales.innerHTML += '<img class="imagen" src="img/' + animales[posicion] + '" alt="">';
}
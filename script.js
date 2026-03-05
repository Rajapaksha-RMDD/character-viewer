
const characters = ["Garfield", "Odie", "Nermal", "Pooky", "Jon"];

const selectBox = document.getElementById("characterSelect");
const image = document.getElementById("characterImage");


characters.forEach(function(character) {
    const option = document.createElement("option");
    option.value = character;
    option.textContent = character;
    selectBox.appendChild(option);
});


image.src = "images/" + characters[0] + ".jpg";


selectBox.addEventListener("change", function() {
    image.src = "images/" + this.value + ".jpg";
});
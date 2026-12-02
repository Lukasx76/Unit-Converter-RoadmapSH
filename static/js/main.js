const list = document.getElementById('conversion-options');
const heading = document.getElementById('targetTag');

list.addEventListener('click', (event) => {
  const option = event.target.closest('a');

  if (!option) {
    return;
  }

  event.preventDefault();

  if (option.textContent.trim() === "Length") {
    heading.innerText = "Enter the Length to convert"
  }
  if (option.textContent.trim() === "Weight") {
    heading.innerText = "Enter the Weight to convert"
  }
  if (option.textContent.trim() === "Temperature") {
    heading.innerText = "Enter the Temperature to convert"
  }

});

// options to convert to 
let acceptableLenghtUnits = [
  "millimeter", "centimeter", 
  "meter", "kilometer", 
  "inch", "foot", 
  "yard", "mile"];

let acceptableWeightUnits = [
  "milligram", "gram", 
  "kilogram", "ounce", "pound"
];

let acceptableTemperatureUnits = [
  "celsius", "fahrenheit", "kelvin"
]

// get the value to convert 

valueInputTag = document.getElementById("value").value
console.log(valueInputTag)

// get the unit to convert from
// get the unit to convert to




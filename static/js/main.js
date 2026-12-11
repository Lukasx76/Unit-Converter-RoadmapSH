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



let acceptableWeightUnits = [
  "milligram", "gram", 
  "kilogram", "ounce", "pound"
];

let acceptableTemperatureUnits = [
  "celsius", "fahrenheit", "kelvin"
]

// get the value to convert 

valueInputValue = document.getElementById("value")
valueUnitFrom = document.getElementById("unitFrom")
valueUnitTo = document.getElementById("unitTo")

button = document.getElementById("button")

button.addEventListener('click', () => {
  const value =  valueInputValue.value;
  const value2 = valueUnitFrom.value;
  const value3 = valueUnitTo.value;

  console.log(value);
  console.log(value2);
  console.log(value3);


});

// creating functions to convert

function convertLenghtUnits(value,unitFrom,unitTo) {

  // options to convert to 
  const acceptableLenghtUnits = [
    "millimeter", "centimeter", 
    "meter", "kilometer", 
    "inch", "foot", 
    "yard", "mile"];

  try {
    let formatedValue = parseFloat(value)

    if (acceptableLenghtUnits.includes(unitFrom.toLowerCase().replace(/\s+/g, '')
        || 
       acceptableLenghtUnits.includes(unitTo.toLowerCase().replace(/\s+/g, '')))) {
        
        switch (unitTo) {
          case value:
            
            break;
        
          default:
            break;
        }
      }

  } catch (error) {
    return "The value couldn't be parsed, please, enter a valid number"
  }

  
}



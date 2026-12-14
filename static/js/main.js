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
  
  convertLenghtUnits(value, value2, value3)
  window.location.href = "solution.html"
});

// creating functions to convert

function convertLenghtUnits(value,unitFrom,unitTo) {

  // options to convert to 
  const acceptableLenghtUnits = [
    "millimeter", "centimeter", 
    "meter", "kilometer", 
    "inch", "foot", 
    "yard", "mile"];

  if (!acceptableLenghtUnits.includes(unitTo) || 
      !acceptableLenghtUnits.includes(unitFrom) ) {
        alert("Please, enter a valid unit to convert to or convert from")
        return
      }

  try {
    let formatedValue = parseFloat(value);
    let contentAnswer=document.createElement("h4");
    let node;

    switch (unitFrom) {
      case "millimeter":
        if (unitTo === "centimeter") {
          node=unitFrom+" ml = " + formatedValue / 10  + "cm" 
          contentAnswer.appendChild(node)
        } 
        else if (unitTo === "meter") {
          node=unitFrom+" ml = " + formatedValue / 1000+ "m"
          contentAnswer.appendChild(node)
        } 
        else if (unitTo === "kilometer") {
          node=unitFrom+" ml = " + formatedValue / 1000000+ "km"
          contentAnswer.appendChild(node)
        } 
        else if (unitTo === "inch") {
          node=unitFrom+" ml = " + formatedValue / 25.4+ "in"
          contentAnswer.appendChild(node)
        } 
        else if (unitTo === "foot") {
          node=unitFrom+" ml = " + formatedValue / 304.8+ "ft"
          contentAnswer.appendChild(node)
        } 
        else if (unitTo === "yard") {
          node=unitFrom+" ml = " + formatedValue / 914.4+ "yd"
          contentAnswer.appendChild(node)
        } 
        else if (unitTo === "mile") {
          node=unitFrom+" ml = " + formatedValue / 1609344+ "mile"
          contentAnswer.appendChild(node)
        }
        break;
      case "centimeter":
        break;
      case "meter":
        break;
      case "kilometer":
        break;
      case "inch":
        break;
      case "foot":
        break;
      case "yard":
        break;
      case "mile":
        break;
    }

  } catch (error) {
      alert("The value couldn't be parsed, please, enter a valid number")
      return
  }

  
}



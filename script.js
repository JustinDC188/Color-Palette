const generateBtn = document.getElementById("generate-btn"); //stores the  html generate Button
const paletteContainer = document.querySelector(".palette-container"); //stores the html palette container

generateBtn.addEventListener("click", generatePalette); //when the generate button is clicked the generate palette function is triggered

paletteContainer.addEventListener("click", function (e) { //functiion fires when clicked
  if (e.target.classList.contains("copy-btn")) { //checks if this condition is met and selects all childeren elements with a class name of "copy-btn"
    const hexValue = e.target.previousElementSibling.textContent;//stores the HTML Hex value content in a variable.

    navigator.clipboard
      .writeText(hexValue)//copies the hexvalue variable to clipboard
      .then(() => showCopySuccess(e.target)) //if the promise is true then the function is triggred
      .catch((err) => alert(err));//if the promise is not met then 
  } else if (e.target.classList.contains("color")) {  //checks if this condition is met and slects all elements iwth a class of 'color'.
    const hexValue = e.target.nextElementSibling.querySelector(".hex-value").textContent;//stores the HTML Hex value content in a variable.

    navigator.clipboard
      .writeText(hexValue) //copies the hexvalue variable to clipboard
      .then(() => showCopySuccess(e.target.nextElementSibling.querySelector(".copy-btn")))
      .catch((err) => console.log(err));
  }
});

function showCopySuccess(element) { //function is triggered 
  element.classList.remove('far', 'fa-copy');
  element.classList.add('fas', 'fa-check');

  element.style.color = 'orange';

  setTimeout(() =>{ //after 1.5 seconds the copy button is reverted back to it's previous style.
  element.classList.remove('fas', 'fa-check');

  element.classList.add('far', 'fa-copy');

  element.style.color = ''}
  ,1500)
}

function generatePalette() { //a function to generate a new color palette
  const colors = []; //an empty array is created

  for(let i = 0; i < 5 ; i++){ //a for loop is used to iterate the colors array 5 times
    colors.push(generateRandomColor()) //each time the condition is met a random color HEX is added to the empty array
  }

  updatePaletteDisplay(colors); //triggers the function with a parameter of the empty array

}

function generateRandomColor(){ //function to generate a random color
  const letters = "0123456789ABCDEF"; //A variable that stores 16 possible string characters to be used later in code.
  let color = "#" //a variable to be used as a stored hex value later in function

  for(let i = 0; i < 6; i++){ //iteraates a total of 6 times each time to create a new hexadecimal number color palette.
    color += letters[Math.floor(Math.random() * 16)] //each time the condition iterates, a character in the stored variable "letter" is appended to the color hex variable.
  }

  return color //The color variable is taken out of this function to be used later on in code.
}


function updatePaletteDisplay(colors){ //function to update palette colors
  const colorBoxes = document.querySelectorAll(".color-box"); //selcts all html elements with a class of color-box.

  colorBoxes.forEach((box, index) =>{ //iterates through each color box and it's index starting from 0.
    const color = colors[index] //creates a variable with a stored value of the hex decimal color of the function's parameter
    const colorDiv = box.querySelector(".color"); //stores the html element with a class of color
    const hexValue = box.querySelector(".hex-value"); //stores an html element with a class of hex-value.

    colorDiv.style.backgroundColor = color; //styles the background color of color palette to the hex color
    hexValue.textContent= color; //changes the text content of the hex value.
  } )
}


window.onload = generatePalette(); //generates function when the window loads

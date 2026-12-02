// Part 1: Date Display
const today = new Date();

const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
const year = today.getFullYear();

const dateMessage = `Today is ${month}/${day}/${year}`;

document.getElementById("dateOutput").textContent = dateMessage;

// Part 2: Number Conversion
const valueOne = "85";
const valueTwo = "150";
const valueThree = "computer";
const valueFour = "24.50";

const numberOne = Number(valueOne);
const numberTwo = Number(valueTwo);
const numberThree = Number(valueThree);
const numberFour = Number(valueFour);

// Build the conversion results
const resultOne = `Original: "${valueOne}" | Converted: ${numberOne} | isNaN: ${Number.isNaN(numberOne)} | isInteger: ${Number.isInteger(numberOne)}`;

const resultTwo = `Original: "${valueTwo}" | Converted: ${numberTwo} | isNaN: ${Number.isNaN(numberTwo)} | isInteger: ${Number.isInteger(numberTwo)}`;

const resultThree = `Original: "${valueThree}" | Converted: ${numberThree} | isNaN: ${Number.isNaN(numberThree)} | isInteger: ${Number.isInteger(numberThree)}`;

const resultFour = `Original: "${valueFour}" | Converted: ${numberFour} | isNaN: ${Number.isNaN(numberFour)} | isInteger: ${Number.isInteger(numberFour)}`;

// Display results on the webpage
document.getElementById("numberConversionOutput").innerHTML =
    `<p>${resultOne}</p>
     <p>${resultTwo}</p>
     <p>${resultThree}</p>
     <p>${resultFour}</p>`;

// Part 3: Math and Number Formatting
const gradeOne = 85;
const gradeTwo = 92;
const gradeThree = 78;

const totalScore = gradeOne + gradeTwo + gradeThree;
const averageScore = totalScore / 3;

// Part 4: Conditional Statements
let gradeStatus;

if (averageScore >= 70) {
    gradeStatus = "Passing";
} else {
    gradeStatus = "Not passing";
}

let numberStatus;

if (Number.isNaN(numberThree)) {
    numberStatus = "This value is not a valid number.";
} else {
    numberStatus = "This value is a valid number.";
}

// Display math and conditional results
document.getElementById("mathOutput").innerHTML =
    `<p>Total Score: ${totalScore}</p>
     <p>Average Score: ${averageScore.toFixed(2)}</p>
     <p>Grade Status: ${gradeStatus}</p>
     <p>${numberStatus}</p>`;


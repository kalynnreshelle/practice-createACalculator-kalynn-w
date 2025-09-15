

// 1) Core math functions


// Absolute value
function absoluteValue(num) {
  return Math.abs(num);
}

// Power: base^exponent
function power(base, exponent) {
  return Math.pow(base, exponent); 
}

// Square root
function squareRoot(num) {
  return Math.sqrt(num);
}

// Maximum and Minimum from an array of numbers
function findMax(numbers) {
  return Math.max(...numbers);
}
function findMin(numbers) {
  return Math.min(...numbers);
}

// Random integer in [min, max]
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Round to N decimal places
function customRound(num, decimals) {
  return Number(num.toFixed(decimals));
}


// 2) Small helpers


// Turn "3, 78, -12, 0.5, 27" into [3, 78, -12, 0.5, 27]
function parseNumberList(input) {
  return input
    .split(",")
    .map(s => parseFloat(s.trim()))
    .filter(n => !Number.isNaN(n));
}

// Safe number prompt (keeps asking until a valid number)
function promptNumber(question, rl) {
  while (true) {
    const raw = rl.question(question);
    const n = Number(raw);
    if (!Number.isNaN(n)) return n;
    console.log("Please enter a valid number.");
  }
}

// Safe integer prompt (for random range, decimals, etc.)
function promptInt(question, rl) {
  while (true) {
    const raw = rl.question(question);
    const n = Number(raw);
    if (Number.isInteger(n)) return n;
    console.log("Please enter a valid whole number (integer).");
  }
}


// 3) Test each function (per assignment)


function runAssignmentTests() {
  console.log("=== Assignment Tests ===");

  // • Find the absolute value of -45.67
  console.log("Absolute Value of -45.67:", absoluteValue(-45.67));

  // • Raise 5 to the power of 3
  console.log("Power 5^3:", power(5, 3));

  // • Calculate the square root of 144
  console.log("Square Root of 144:", squareRoot(144));

  // • Determine the largest and smallest values from [3, 78, -12, 0.5, 27]
  const sample = [3, 78, -12, 0.5, 27];
  console.log("Max of [3, 78, -12, 0.5, 27]:", findMax(sample));
  console.log("Min of [3, 78, -12, 0.5, 27]:", findMin(sample));

  // • Generate a random number between 1 and 50
  console.log("Random number [1..50]:", randomNumber(1, 50));

  // • Round 23.67891 to 2 decimal places
  console.log("Round 23.67891 to 2 decimals:", customRound(23.67891, 2));

  console.log("========================\n");
}


// 4) Combine into a menu program
function runCalculatorMenu() {
  const readline = require("readline-sync");
  console.log("Welcome to your personal Math Assitant! Choose an option.\n");

  let choice = "";
  while (choice !== "7") {
    console.log("1) Absolute Value");
    console.log("2) Power (base^exponent)");
    console.log("3) Square Root");
    console.log("4) Max & Min from a list");
    console.log("5) Random Integer in a range");
    console.log("6) Custom Rounding");
    console.log("7) Exit");
    choice = readline.question("\nEnter a choice (1-7): ").trim();

    console.log();
    switch (choice) {
      case "1": {
        const num = promptNumber("Enter a number: ", readline);
        console.log("Result:", absoluteValue(num));
        break;
      }

      case "2": {
        const base = promptNumber("Enter the base: ", readline);
        const exponent = promptNumber("Enter the exponent: ", readline);
        console.log("Result:", power(base, exponent));
        break;
      }

      case "3": {
        const num = promptNumber("Enter a number: ", readline);
        if (num < 0) {
          console.log("Note: square root of a negative is NaN in basic Math.sqrt.");
        }
        console.log("Result:", squareRoot(num));
        break;
      }

      case "4": {
        const raw = readline.question(
          "Enter numbers separated by commas (e.g., 3, 78, -12, 0.5, 27): "
        );
        const list = parseNumberList(raw);
        if (list.length === 0) {
          console.log("No valid numbers detected.");
        } else {
          console.log("Max:", findMax(list));
          console.log("Min:", findMin(list));
        }
        break;
      }

      case "5": {
        const min = promptInt("Enter min (integer): ", readline);
        const max = promptInt("Enter max (integer): ", readline);
        if (max < min) {
          console.log("Max should be >= min.");
        } else {
          console.log("Random:", randomNumber(min, max));
        }
        break;
      }

      case "6": {
        const num = promptNumber("Enter a number: ", readline);
        const places = promptInt("How many decimal places? ", readline);
        console.log("Result:", customRound(num, places));
        break;
      }

      case "7":
        console.log("Goodbye!");
        break;

      default:
        console.log("Please choose a valid option (1-7).");
    }

    console.log();
  }
}



// 5) Run the combined program

runCalculatorMenu();

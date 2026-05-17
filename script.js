// ==========================================================
// ASSIGNMENT 2 FUNCTIONS (Arrow Functions)
// ==========================================================

// Task 1: While Loop from 1 to 20
const printOneToTwenty = () => {
    var result = "Numbers 1 to 20:\n";
    var i = 1;
    while (i <= 20) {
        result += i + " ";
        i++;
    }
    return result;
};

// Task 2: Even numbers up to user limit
const getEvenNumbers = (limit) => {
    var result = "Even numbers up to " + limit + ":\n";
    for (var i = 2; i <= limit; i += 2) {
        result += i + " ";
    }
    return result;
};

// Task 3: Multiplication Table generator
const generateTable = (num) => {
    var result = "Multiplication Table of " + num + ":\n\n";
    for (var i = 1; i <= 10; i++) {
        result += num + " x " + i + " = " + (num * i) + "\n";
    }
    return result;
};

// Task 4: Do...While Countdown
const countdownTenToOne = () => {
    var result = "Countdown:\n";
    var count = 10;
    do {
        result += count + " ";
        count--;
    } while (count >= 1);
    return result;
};

// Task 5: Password Verification Logic
const verifyPassword = (correctPass) => {
    var userInput;
    do {
        userInput = prompt("Enter the secret password to gain entry:");
        if (userInput === null) return "Cancelled"; 
    } while (userInput !== correctPass);
    
    return "Access Granted!";
};


// ==========================================================
// ASSIGNMENT 2 BUTTON EVENT HANDLERS
// ==========================================================

function runLoopTask1() {
    var output = printOneToTwenty();
    alert(output);
}

function runLoopTask2() {
    var userLimit = parseInt(prompt("Enter the maximum number limit:"));
    if (!isNaN(userLimit) && userLimit >= 2) {
        var output = getEvenNumbers(userLimit);
        alert(output);
    } else {
        alert("Please enter a valid number higher than 1.");
    }
}

function runLoopTask3() {
    var userNum = parseInt(prompt("Which number's table do you want to see?"));
    if (!isNaN(userNum)) {
        var output = generateTable(userNum);
        alert(output);
    } else {
        alert("Please enter a valid number.");
    }
}

function runLoopTask4() {
    var output = countdownTenToOne();
    alert(output);
}

function runLoopTask5() {
    var secureKey = "uit123"; 
    alert("Hint: The correct password is '" + secureKey + "'");
    var output = verifyPassword(secureKey);
    if (output !== "Cancelled") {
        alert(output);
    }
}
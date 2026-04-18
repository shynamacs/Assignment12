function divide(a, b) {
    try {
        if (b === 0) {
            throw new Error("cannot divide by zero!");
        }
        console.log("result:", a / b);
    } catch (e) {
        console.log("error:", e.message);
    }
}

divide(20, 5); // result: 4
divide(10, 0); // error: cannot divide by zero!
console.log('this has to run even if it throws an error');

// exercise13 - Adding finally
function divideWithFinally(a, b) {
    try {
        if (b === 0) {
            throw new Error("cannot divide by zero!");
        }
        console.log("result:", a / b);
    } catch (e) {
        console.log("error:", e.message);
    } finally {
        console.log("operation completed");
    }
}

divideWithFinally(50, 5); // result: 10 operation completed
divideWithFinally(30, 0); // error: cannot divide by zero! operation completed
        
  
function checkAge(age) {
    try {
        if (age < 18) {
            throw new Error("access denied");
        }
        console.log("welcome, access granted");
    } catch (e) {
        console.log("error:", e.message);
    }
}

checkAge(16); // error: access denied
checkAge(32); // welcome, access granted

// exercise15 - handling JSON errors
let data = '{"name": "Puri", "age": 25}';

try {
    let parsed = JSON.parse(data);
    console.log("Parsed data:", parsed);
} catch (e) {
    console.log("JSON error:", e.message);
}

function parseJSON(jsonString) {
    try {
        let user = JSON.parse(jsonString);
        console.log("user name:", user.name);
    } catch (e) {
        console.log("error parsing JSON:", e.message);
    }
}

parseJSON(data); // user name: Puri
parseJSON('{"name": "Puri", "age": 25}'); // user name: Puri

// exercise16 - multiple error types
function checkNumber(input) {
    try {
        if (isNaN(input)) {
            throw new Error("not a number");
        }

        if (input > 100) {
            throw new Error("too large");
        }

        console.log("valid number:", input);
    } catch (e) {
        console.log("error:", e.message);
    }
}

checkNumber("abc"); // error: not a number
checkNumber(250); // error: too large
checkNumber(33); // valid number: 33

const users = [
  { name: "Alice", balance: 1500 },
  { name: "Bob",   balance: 800  },
  { name: "Carol", balance: 2200 },
];

// 1. Display names
const names = users.map(user => user.name);
console.log("All users:", names);

// 2. Filter balance > 1000
const wealthy = users.filter(user => user.balance > 1000);
console.log("Balance > 1000:", wealthy.map(u => u.name));

// 3. Withdraw with try-catch-finally
function withdraw(user, amount) {
  try {
    if (amount > user.balance) {
      throw new Error("Insufficient balance");
    }
    user.balance -= amount;
    console.log(`Withdrew ${amount}. New balance: ${user.balance}`);
  } catch (e) {
    console.log(`Error for ${user.name}: ${e.message}`);
  } finally {
    console.log("Transaction logged.");
  }
}

withdraw(users[0], 2000);  // Error: Insufficient balance
withdraw(users[2], 500);   // Withdrew 500. New balance: 1700


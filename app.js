// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ ASSIGNMENT 05 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ CHAPTERs 21-25 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 01 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var firstName = prompt("Enter your first name:");

// var lastName = prompt("Enter your last name:");

// var fullName = firstName.concat(" ", lastName);

// document.write("Hello " + fullName + "! Welcome.");

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 02 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var favPhone = prompt("Enter your favorite mobile phone model:");

// document.write("My favorite phone is: " + favPhone + "<br>");

// document.write("Length of string: " + favPhone.length);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 03 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var word = "Pakistani";

// var index = word.indexOf("n");

// document.write("String: " + word + "<br>");

// document.write("Index of 'n': " + index);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 04 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var word = "Hello World";

// var lastIndex = word.lastIndexOf("l");

// document.write("String: " + word + "<br>");

// document.write("Last index of 'l': " + lastIndex);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 05 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var word = "Pakistani";

// var char = word.charAt(3);

// document.write("String: " + word + "<br>");

// document.write("Character at index 3: " + char);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 07 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var city = "Hyderabad";

// var newCity = city.replace("Hyder", "Islam");

// document.write("City: " + city + "<br>");

// document.write("After replacement: " + newCity);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 08 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var message = "Ali and Sami are best friends. They play cricket and football together.";

// var newMessage = message.replaceAll("and", "&");

// document.write("Message: " + message + "<br>");

// document.write("After replacement: " + newMessage);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 09 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var str = "472";

// var num = Number(str);

// document.write("Value: " + str + "<br>");

// document.write("Type: " + typeof(str) + "<br><br>");

// document.write("Value: " + num + "<br>");

// document.write("Type: " + typeof(num));

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 10 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var userInput = prompt("Enter any text:");

// var upperCaseInput = userInput.toUpperCase();

// document.write("User Input: " + userInput + "<br>");

// document.write("Upper Case: " + upperCaseInput);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 12 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var num = 35.36;

// var str = num.toString();

// var result = str.replace(".", "");

// document.write("Number: " + num + "<br>");

// document.write("Result: " + result);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 13 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var username = prompt("Enter your username:");

// function isValidUsername(name) {
//     if (name.includes("@") || name.includes(".") || name.includes("!")) {
//         return false;
//     }
//     return true;
// }
// if (isValidUsername(username)) {
//     document.write("Valid Username: " + username);
// } else {
//     document.write("Invalid Username  <br> Please enter a valid username without @ . !");
// }

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 14 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var A = ["cake", "apple pie", "cookie", "patties"];

// var userInput = prompt("Welcome! What do you want to order?");

// var item = userInput.toLowerCase();

// var found = false;

// for (let i = 0; i < A.length; i++) {
//     if (A[i].toLowerCase() === item) {
//         found = true;
//         break;
//     }
// }

// if (found) {
//     document.write(userInput + " is available at index " + A.indexOf(A.find(x => x.toLowerCase() === item)) + " in our bakery.");
// } else {
//     document.write("We are sorry. " + userInput + " is not available in our bakery.");
// }

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 16 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var userInput = prompt("Enter any text:");

// var lastChar = userInput.charAt(userInput.length - 1);

// document.write("Last character is: " + lastChar);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 17 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var userInput = prompt("Enter any text:");

// var lastChar = userInput.charAt(userInput.length - 1);

// document.write("Last character is: " + lastChar);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 18 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var str = "The quick brown Fogg jump over the lazy dog";

// var words = str.toLowerCase().split(" ");

// var count = 0;
// for (let i = 0; i < words.length; i++) {
//   if (words[i] === "the") {
//     count++;
//   }
// }
// document.write("The word 'the' occurs " + count + " times in the string.");


// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ CHAPTERs 26-30 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 01 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var num = prompt("Enter a positive number:");

// num = +(num);

// var roundValue = Math.round(num);

// var floorValue = Math.floor(num);

// var ceilValue = Math.ceil(num);


// document.write("Number: " + num + "<br>");

// document.write("Round off value: " + roundValue + "<br>");

// document.write("Floor value: " + floorValue + "<br>");

// document.write("Ceil value: " + ceilValue + "<br>");

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 02 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var num = prompt("Enter a negative floating point number:");

// num = +(num);

// var roundValue = Math.round(num);

// var floorValue = Math.floor(num);

// var ceilValue = Math.ceil(num);

// document.write("Number: " + num + "<br>");

// document.write("Round off value: " + roundValue + "<br>");

// document.write("Floor value: " + floorValue + "<br>");

// document.write("Ceil value: " + ceilValue + "<br>");

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 03 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //


// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 04 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var diceValue = Math.floor(Math.random() * 6) + 1;

// document.write("Random dice value: " + diceValue);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 05 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var toss = Math.random();

// var result;
// if (toss < 0.5) {
//     result = "Heads";
// } else {
//     result = "Tails";
// }

// document.write("Random coin value: " + result);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 06 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var randomNumber = Math.floor(Math.random() * 100) + 1;

// document.write("Random number between 1 and 100: " + randomNumber);

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 07 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var userInput = prompt("Enter your weight:");

// var weight = +(userInput);

// document.write("Your weight is: " + weight + " kilograms");

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Q NO : 08 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

// var secretNumber = Math.floor(Math.random() * 10) + 1;

// var userGuess = +prompt("Guess a number between 1 and 10:");

// if (userGuess === secretNumber) {
//     document.write(" Congratulations! You guessed the secret number " + secretNumber);
// } else {
//     document.write(" Sorry, the secret number was " + secretNumber + ". Try again!");
// }


// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ THE END... ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //
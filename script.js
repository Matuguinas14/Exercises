let output = "";

let idAnswer = prompt("Are you wearing your school ID? (yes/no)");
idAnswer = idAnswer.toLowerCase();

if (idAnswer === "yes") {
  output += "Welcome to the event!<br>";
} else {
  output += "Access denied.<br>";
}
let studentAnswer = prompt("Are you a student? (yes/no)");
let seniorAnswer = prompt("Are you a senior citizen? (yes/no)");
studentAnswer = studentAnswer.toLowerCase();
seniorAnswer = seniorAnswer.toLowerCase();

if (seniorAnswer === "yes") {
  output += "You get a discounted fare!<br>";
} else if (studentAnswer === "yes") {
  output += "You get a discounted fare!<br>";
} else {
  output += "You pay the regular fare.<br>";
}
let score = Number(prompt("What is your quiz score? (0-100)"));
if (score < 0 || score > 100) {
  output += "Invalid<br>";
} else if (score >= 90) {
  output += "Excellent<br>";
} else if (score >= 75) {
  output += "Good job<br>";
} else if (score >= 60) {
  output += "You passed<br>";
} else {
  output += "You need to review<br>";
}
let choice = prompt("Choose a promo: A, B, or C").toUpperCase();
switch (choice) {
  case "A":
    output += "1GB for 1 day<br>";
    break;
  case "B":
    output += "5GB for 7 days<br>";
    break;
  case "C":
    output += "10GB for 30 days<br>";
    break;
  default:
    output += "Invalid choice<br>";
}
let name = prompt("Enter your full name").toLowerCase();
let vowelCount = 0;
for (let i = 0; i < name.length; i++) {
  if ("aeiou".includes(name[i])) {
    vowelCount++;
  }
}
output += "Your name contains " + vowelCount + " vowels.<br>";
let username = prompt("Enter your username");
let isValidUsername = /^[a-zA-Z0-9_]{3,}$/.test(username); 
if (isValidUsername) {
  output += "Username is valid<br>";
} else {
  output += "Username is not valid<br>";
}
let password = prompt("Enter your password");
let correctPassword = "Grade9JS"; 
if (password === correctPassword) {
  output += "Account unlocked<br>";
} else {
  output += "Account locked<br>";
}
document.getElementById("output").innerHTML = output;

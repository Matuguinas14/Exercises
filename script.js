let idAnswer = prompt("Are you wearing your school ID? (yes/no)");
idAnswer = idAnswer.toLowerCase();

if (idAnswer === "yes") {
  document.getElementById("output").innerHTML = "Welcome to the event!";
} else {
  document.getElementById("output").innerHTML = "Access denied.";
}
let studentAnswer = prompt("Are you a student? (yes/no)");
let seniorAnswer = prompt("Are you a senior citizen? (yes/no)");
studentAnswer = studentAnswer.toLowerCase();
seniorAnswer = seniorAnswer.toLowerCase();
if (studentAnswer === "yes" || seniorAnswer === "yes") {
  document.getElementById("output").innerHTML = "You get a discounted fare!";
} else {
  document.getElementById("output").innerHTML = "You pay the regular fare.";
}
let score = Number(prompt("What is your quiz score? (0-100)"));
if (score < 0 || score > 100) {
  document.getElementById("output").innerHTML = "Invalid score.";
} else if (score >= 90) {
  document.getElementById("output").innerHTML = "Excellent";
} else if (score >= 75) {
  document.getElementById("output").innerHTML = "Good job";
} else if (score >= 60) {
  document.getElementById("output").innerHTML = "You passed";
} else {
  document.getElementById("output").innerHTML = "You need to review";
}
let choice = prompt("Choose a promo: A, B, or C").toUpperCase();
switch (choice) {
  case "A":
    document.getElementById("output").innerHTML = "1GB for 1 day";
    break;
  case "B":
    document.getElementById("output").innerHTML = "5GB for 7 days";
    break;
  case "C":
    document.getElementById("output").innerHTML = "10GB for 30 days";
    break;
  default:
    document.getElementById("output").innerHTML = "Invalid choice";
}
let name = prompt("Enter your full name").toLowerCase();
let vowelCount = 0;
for (let i = 0; i < name.length; i++) {
  if ("aeiou".includes(name[i])) {
    vowelCount++;
  }
}
document.getElementById("output").innerHTML = "Your name contains " + vowelCount + " vowels.";

//question 1
let a = 9.8;
let b = parseFloat(a);
console.log(b);
if (b !== 10) {b=10}
console.log(b);

//question 2
let programmingLanguage = "python";
let proLang = "jargon";
let programmingLang = programmingLanguage + " " + proLang;
console.log(programmingLanguage.includes("on"));
console.log(proLang.includes("on"));
console.log(programmingLang.includes("on"));

//question 3
let course = "I hope this course is not full of jargon.";
console.log(course.includes("jargon"));

//question 4
const randomNum = Math.floor(Math.random() * 101);
console.log(randomNum);

//question 5
const randomNum1 = Math.floor(Math.random() * 51) + 50;
console.log(randomNum1);

//question 6
let studentGrade = prompt("Enter your grade:");
switch (true) {
    case (studentGrade >= 80):
        alert("You got an A.")
        break;
    case (studentGrade >= 70 && studentGrade < 89):
        alert("You got a B.");
        break;
    case (studentGrade >= 60 && studentGrade < 69):
        alert("You got a C.");
        break;
    case (studentGrade >= 50 && studentGrade < 59):
        alert("You got a D.");
        break;
    case (studentGrade < 50):
        alert("You got an F.");
        break;
    default:
        alert("Invalid grade entered.");       
}





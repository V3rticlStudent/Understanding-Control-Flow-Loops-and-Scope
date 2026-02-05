// If, Else
let number = 3; 

if (number > 0) {
console.log("The number is positive.");
} else if (number < 0) {
console.log("The number is negative.");
} else {
console.log("The number is zero.");
}

// Switch
let day = 4; 

switch (day) {
case 1:
console.log("Sunday");
break;
case 2:
console.log("Monday");
break;
case 3:
console.log("Tuesday");
break;
case 4:
console.log("Wednesday");
break;
case 5:
console.log("Thursday");
break;
case 6:
console.log("Friday");
break;
case 7:
console.log("Saturday");
break;
default:
console.log("Invalid day number");
}

// For Loop
console.log("For Loop:");
for (let i = 1; i <= 5; i++) {
console.log(i);
}

// While Loop
console.log("While Loop:");
let i = 1;
while (i <= 5) {
console.log(i);
i++;
}

// Do...While Loop
console.log("Do...While Loop:");
let j = 1;
do {
console.log(j);
j++;
} while (j <= 5);

// Using break
console.log("Break Example:");
for (let i = 1; i <= 5; i++) {
if (i === 3) {
break;
}
console.log(i);
}

// Using continue
console.log("Continue Example:");
for (let i = 1; i <= 5; i++) {
if (i === 3) {
continue; 
}
console.log(i);
}

// Scope & Context
let globalVar = "I'm global!";


function scopeExample() {
let localVar = "I'm local!";


console.log("Inside function:");
console.log(globalVar); 
console.log(localVar); 
}


scopeExample();


console.log("Outside function:");
console.log(globalVar); 
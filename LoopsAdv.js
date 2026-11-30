// TODO: Create a function called sum. The function will take in a parameter andcalculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Makesureto test your code effectively.
function sum(num) {
  if (typeof num === "string" || num % 1 !== 0) {
    return "The Value Passed is not a number";
  } else {
    let sumnum = 0;
    for (let i = 0; i <= num; i++) {
      sumnum += i;
    }
    return sumnum;
  }
}
console.log(sum(5));
console.log(sum(50));
console.log(sum(500));
console.log(sum(5.5));
console.log(sum(5.55));
console.log(sum("Five"));
console.log(sum("5"));
console.log(sum("Five and 5"));

// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24
function factorial(num) {
  if (typeof num === "string" || num % 1 !== 0 || num < 0) {
    return "The Value Passed is not a number";
  } else {
    let factorial = 1;
    for (let i = num; i >= 1 ; i--) {
      factorial *= i;
    }
    return factorial;
  }
}
console.log(factorial(5));
console.log(factorial(10));
console.log(factorial(15));
console.log(factorial(5.5));
console.log(factorial(5.55));
console.log(factorial("Five"));
console.log(factorial("Five and 5"));

// TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25
function funkyMath(num1, num2, num3, num4) {
  if (num3 == undefined && num4 == undefined) {
    return num1 - num2
  } else if (num4 == undefined) {
    return num1 + num2 + num3
  } else {
    return (num1 + num2) / (num3 + num4)
  }
}
console.log(funkyMath(49, 4));
console.log(funkyMath(49, 4, 94));
console.log(funkyMath(94, 4, 49, 9));

// TODO: Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest
const currentArray = [1, 2, 33, 45, 6, 44]
let oddArray = []
let evenArray = []
for (let i = 0; i < currentArray.length; i++) {
  if ((currentArray[i] % 2) != 0 ){
    oddArray.push(currentArray[i])
  } else if ((currentArray[i] % 2) == 0) {
    evenArray.push(currentArray[i])
  }
}
console.log(oddArray);
console.log(evenArray);

// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
let me = {
  firstName: "Nicholas",
  lastName: "Wolfaardt",
  age: 22,
  favouriteColour: "Blue",
  dreamCar: "Ford Mustang"
}
console.log(me);

// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me.favouriteFood = "Pizza"
console.log(me);

// TODO: . Now delete the age property from the object.
delete me.age
console.log(me);





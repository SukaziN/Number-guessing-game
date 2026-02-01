let number = Math.floor(Math.random() * 5 + 1);
console.log(number);
let isCorrect = false;
let guess = prompt("Guess a number between 1 and 5.");
guess = Number(guess);
console.log(guess);
while (guess <= 5 && isCorrect) {
  if (guess < number) {
    console.log(
      "Your guess is less than the randomly generated number. Try again",
    );
  } else if (guess > number) {
    console.log(
      "Your guess is greater than the randomly generated number. Try again!",
    );
  } else {
    console.log("Correct!");
    isCorrect = true;
  }
}

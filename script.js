let max = 5;
let number = Math.floor(Math.random() * max) + 1;
console.log(number);
let isCorrect = false;

function play() {
  while (!isCorrect) {
    let guess = prompt("Guess a number between 1 and 5.");
    guess = Number(guess);
    console.log(guess);

    if (guess === number) {
      console.log("Correct!");
      isCorrect = true;
    } else if (guess > number) {
      console.log(
        "Your guess is greater than the randomly generated number. Try again!",
      );
    } else {
      console.log(
        "Your guess is less than the randomly generated number. Try again",
      );
    }
  }
}

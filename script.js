function play() {
  let max = 5;
  let number = Math.floor(Math.random() * max) + 1;
  console.log(number);
  let isCorrect = false; //moved these into function to try eliminating the need to refresh the page for a new game (so the button works each click without page refresh) SUCCESS!
  let results = document.getElementById("results");
  while (!isCorrect) {
    let guess = prompt("Guess a number between 1 and 5.");
    guess = Number(guess);
    console.log(guess);

    if (guess === number) {
      console.log("Correct!");
      isCorrect = true;
      results.innerHTML = `Computer generated random number: ${number}.
    Your guess: ${guess}. Congratulations, it's a match!`;
    } else if (guess > number) {
      console.log(
        "Your guess is greater than the randomly generated number. Try again!",
      );
      alert(
        `Your guess: ${guess}, is greater than the randomly generated number. Try again!`,
      );
    } else {
      console.log(
        "Your guess is less than the randomly generated number. Try again!",
      );
      alert(
        `Your guess: ${guess}, is less than the randomly generated number. Try again!`,
      );
    }
  }
}

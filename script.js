function play() {
  let max = 5;
  let number = Math.floor(Math.random() * max) + 1;
  let isCorrect = false;
  let results = document.getElementById("results");
  while (!isCorrect) {
    let guess = prompt("Guess a number between 1 and 5.");
    guess = Number(guess);

    if (guess === number) {
      isCorrect = true;
      results.innerHTML = `Computer generated random number: ${number}.
    Your guess: ${guess}. Congratulations, it's a match!`;
    } else if (guess > number) {
      alert(
        `Your guess: ${guess}, is greater than the randomly generated number. Try again!`,
      );
    } else {
      alert(
        `Your guess: ${guess}, is less than the randomly generated number. Try again!`,
      );
    }
  }
}

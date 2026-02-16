let wins = 0;
let losses = 0;
let ties = 0;

const choices = ["R", "P", "S"];

let playAgain = true;

while (playAgain) {
  let userChoice = prompt("Enter R for Rock, P for Paper, or S for Scissors:");

  if (!userChoice) {
    break;
  }

  userChoice = userChoice.toUpperCase();

  if (!choices.includes(userChoice)) {
    alert("Invalid choice. Please enter R, P, or S.");
    continue;
  }

  const computerChoice = choices[Math.floor(Math.random() * choices.length)];

  let resultMessage = `You chose ${userChoice}\nComputer chose ${computerChoice}\n\n`;

  if (userChoice === computerChoice) {
    ties++;
    resultMessage += "It's a tie!";
  } else if (
    (userChoice === "R" && computerChoice === "S") ||
    (userChoice === "P" && computerChoice === "R") ||
    (userChoice === "S" && computerChoice === "P")
  ) {
    wins++;
    resultMessage += "You win!";
  } else {
    losses++;
    resultMessage += "You lose!";
  }

  alert(
    `${resultMessage}\n\nWins: ${wins}\nLosses: ${losses}\nTies: ${ties}`
  );

  playAgain = confirm("Do you want to play again?");
}
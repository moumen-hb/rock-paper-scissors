const choices = ["rock", "paper", "scissors"];
const results = ["win", "lose", "draw"];

let roundsPlayed = 0;
let roundsWon = 0;
let roundsLost = 0;
let roundsDrawn = 0;

// Return a random integer between 0 and (max - 1)
function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

// Randomly return "rock", "paper" or "scissors"
function getComputerChoice() {
  return choices[getRandomInt(3)];
}

// Get the player's choices
function getPlayerChoice() {
  const message = "Enter 1 for [rock], 2 for [paper], 3 for [scissors], or q to quit";

  let choice = prompt(message);

  switch (choice) {
    case '1':
      return choices[0];
      break;
    case '2':
      return choices[1];
      break;
    case '3':
      return choices[2];
      break;
    case 'q':
      return 'quit';
      break;
    default:
      return null;
  }
}

// Game logic
function getRoundResult(playerChoice, computerChoice) {
  // a list of all possible game cases
  const cases = [
    playerChoice == computerChoice, // draw
    playerChoice == choices[0] && computerChoice == choices[1], // lose
    playerChoice == choices[0] && computerChoice == choices[2], // win
    playerChoice == choices[1] && computerChoice == choices[0], // win
    playerChoice == choices[1] && computerChoice == choices[2], // lose
    playerChoice == choices[2] && computerChoice == choices[0], // lose
    playerChoice == choices[2] && computerChoice == choices[1], // win
  ]

  switch (true) {
    case cases[0]:
      return results[2];
      break;
    case cases[1]:
      return results[1];
      break;
    case cases[2]:
      return results[0];
      break;
    case cases[3]:
      return results[0];
      break;
    case cases[4]:
      return results[1];
      break;
    case cases[5]:
      return results[1];
      break;
    case cases[6]:
      return results[0];
      break;
  }
}

function trackScore(result) {
  switch (result) {
    case results[0]:
      roundsWon++;
      break;
    case results[1]:
      roundsLost++;
      break;
    case results[2]:
      roundsDrawn++;
      break;
  }
  roundsPlayed++;
}

// Game loop
while (true) {
  let playerChoice = getPlayerChoice();
  let computerChoice = getComputerChoice();

  if (playerChoice == "quit") break; // Break the game loop
  if (playerChoice == null) continue; // Restart the game loop if the player inserts an invalid input

  let result = getRoundResult(playerChoice, computerChoice);
  trackScore(result);

  let message = "";
  if (result == "win") message = "You Win :)";
  else if (result == "lose") message = "You Lose :(";
  else message = "It's a Draw :|";

  let scoreMessage = `Played: ${roundsPlayed} | Win: ${roundsWon} | Lose: ${roundsLost} | Draw: ${roundsDrawn}`;

  alert(`You: ${playerChoice} | Computer: ${computerChoice}\n` + message + "\n" + scoreMessage);
}

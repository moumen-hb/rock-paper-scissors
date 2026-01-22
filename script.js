const choices = ["rock", "paper", "scissors"];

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

  switch(choice) {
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

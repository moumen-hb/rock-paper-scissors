// Return a random integer between 0 and (max - 1)
function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

// Randomly return "rock", "paper" or "scissors"
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[getRandomInt(3)];
}

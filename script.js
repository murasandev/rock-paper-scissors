let humanScore = 0;
let computerScore = 0;

//GET 
//  random number between 0-2 for computer choice
function getRandomNumber(max = 3) {
    return computerNumber = Math.floor(Math.random() * max);
}

//SET
//  computer choice: Rock, Paper, or Scissors
function setComputerChoice() {
    switch (computerNumber) {
        case 0:
            console.log("rock");
            break;
        case 1:
            console.log("paper");
            break;
        case 2:
            console.log("scissors");
            break;
    }
}

//GET 
//  user choice using prompt method
//SET
//  user choice to lowercase
//ASSIGN
//  number value to user choice
function getUserChoice(){
    let userChoice = prompt("Rock, Paper, or Scissors?");
    userChoice = userChoice.toLowerCase();
    
    switch(userChoice) {
        case "rock":
            console.log("you chose rock");
            userNumber = 0;
            break;
        case "paper":
            console.log("you chose paper");
            userNumber = 1;
            break;
        case "scissors":
            console.log("you chose scissors");
            userNumber = 2;
            break;
        default:
            console.log("invalid input");
            break;
    }
}

//COMPARE
//  human choice to computer choice
//  if computer choice - human choice 
//      = 1 or -2, computer wins
//      = -1 or 2 human wins
//      or equal, tie
function compareChoices() {
    switch(computerNumber - userNumber) {
        //computer win conditions
        case 1:
        case -2:
            ++computerScore;
            console.log(`Computer Number: ${computerNumber} User Number ${userNumber}, COMPUTER WINS`);
            console.log(`human score ${humanScore} computer score ${computerScore}`);
            break;
        //user win conditions
        case -1:
        case 2:
            ++humanScore;
            console.log(`Computer Number: ${computerNumber} User Number ${userNumber}, USER WINS`);
            console.log(`human score ${humanScore} computer score ${computerScore}`);
            break;
        //tie condition
        case 0:
            console.log(`Computer Number: ${computerNumber} User Number ${userNumber}, TIE`);
            console.log(`human score ${humanScore} computer score ${computerScore}`);
            break;
    }
}

//Play game first to 5 wins
function playGame() {
    let userNumber;
    let computerNumber;
    
    function playRound(){
        getUserChoice();
        console.log(`User Number Choice: ${userNumber}`);
        getRandomNumber();
        setComputerChoice();
        compareChoices();
    }
    
    while (humanScore < 5 && computerScore < 5) {
        playRound();
    }
}

playGame();

//GET random number between 0-2
function getRandomNumber(max = 3) {
    return Math.floor(Math.random() * max);
}

//randomly GET computer choice: Rock, Paper, or Scissors
function getComputerChoice() {
    let computerNumber = getRandomNumber();
    console.log(computerNumber);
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
    
        default:
            break;
    }
}

//GET user choice using prompt method

//SET human and computer score values

getComputerChoice();
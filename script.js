

let humanScore = 0;
let computerScore = 0;


/*  Prompt user for input
    Log choice
*/
function getHumanChoice() {
    let input = prompt("Is your next move rock, paper, or scissors?");

    return input;
    
    console.log(input);
}

/*  
    Take strings human and computer choices as input
    IF human picks rock 
        IF computer picks paper THEN
            Human loses
        ELSE IF computer picks scissors THEN
            Human wins
    ELSE IF human picks paper 
        IF computer picks scissors THEN
            Human loses
        ELSE IF computer picks rock THEN
            Human wins
    ELSE IF human picks scissors 
        IF computer picks rock THEN
            Human loses
        ELSE IF computer picks paper THEN
            Human wins
    ELSE
        Neither wins
    Log the winner of the round
    Increment score of human or computer based on winner
*/
function playRound(humanChoice, computerChoice) {
    if (humanChoice.toLowerCase() === "rock") {
        if (computerChoice === "paper") {
            console.log("You lose! Rock loses to paper.")
            computerScore++;
        }
        else if (computerChoice === "scissors") {
            console.log("You win! Rock wins over scissors.")
            humanScore++;
        }
        else {
            console.log("Tie");
        }
    }
    else if (humanChoice.toLowerCase() === "paper") {
        if (computerChoice === "scissors") {
            console.log("You lose! Paper loses to scissors.");
            computerScore++;
        }
        else if (computerChoice === "rock") {
            console.log("You win! Paper wins over rock.");
            humanScore++;
        }
        else {
            console.log("Tie");
        }
    }
    else if (humanChoice.toLowerCase() === "scissors") {
        if (computerChoice === "rock") {
            console.log("You lose! Scissors loses to rock.");
            computerScore++;
        }
        else if (computerChoice === "paper") {
            console.log("You win! Scissors wins over paper.")
            humanScore++;
        }
        else {
            console.log("Tie");
        }
    }
}

/* Loop through 5 rounds
        Ask the user for their choice
        Randomize the computer's choice
        Call playRound()
    If human score is higher than computer's score THEN
        Log that human won
    ELSE
        Log that computer won
*/
function playGame() {
    for (x = 0; x < 5; x++) {
        playRound(getHumanChoice(), randomizeComputerChoice())
    }

    if (humanScore > computerScore) {
        console.log("You win with " + humanScore + " points!");
    }
    else if (humanScore == computerScore) {
        console.log("Both of you have " + humanScore + " points! Tie!");
    }
    else {
        console.log("You lose!");
    }
}

function randomizeComputerChoice(){
    const choices = ["rock", "paper", "scissors"];

    return choices[Math.floor(Math.random() * choices.length)];
}

playGame();
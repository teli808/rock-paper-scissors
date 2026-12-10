

let humanScore = 0;
let computerScore = 0;


/*  Prompt user for input
    Log choice
*/
function getHumanChoice() {
    let input = prompt("Is your next move rock, paper, or scissors?");

    return input.toUpperCase();
    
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

    if (humanChoice === computerChoice) {
        console.log("Tie! No one wins.");
    }
    // Human lose conditions
    else if (
        (humanChoice === "ROCK" && computerChoice === "PAPER") ||
        (humanChoice === "PAPER" && computerChoice === "SCISSORS") ||
        (humanChoice === "SCISSORS" && computerChoice === "ROCK")
    ) {
        console.log(`You lose! You chose ${humanChoice} while the computer chose ${computerChoice}.`)
        computerScore++;
    }
    // Human win conditions
    else if (
        (humanChoice === "ROCK" && computerChoice === "SCISSORS") ||
        (humanChoice === "PAPER" && computerChoice === "ROCK") ||
        (humanChoice === "SCISSORS" && computerChoice === "PAPER")
    ) {
        console.log(`You win! You chose ${humanChoice} while the computer chose ${computerChoice}.`)
        humanScore++;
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
        console.log("You lose with " + humanScore + " points!");
    }
}

function randomizeComputerChoice(){
    const choices = ["ROCK", "PAPER", "SCISSORS"];

    return choices[Math.floor(Math.random() * choices.length)];
}

playGame();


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
    }
}

playRound(getHumanChoice(), "scissors");
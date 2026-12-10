/* PSEUDOCODE
    Prompt user for input
    If user inputs rock, print rock
    Else if user inputs paper, print paper
    Else if user inputs scissors, print scissors
*/

let humanScore = 0;
let computerScore = 0;

function getHumanChoice() {
    let input = prompt("Is your next move rock, paper, or scissors?");
    
    console.log(input);
}

getHumanChoice();
// Rock, Paper and Scissors
// getting computer selection
function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    let choice = choices[Math.floor(Math.random() * choices.length)];
    return choice.toLowerCase();
}

// getting user choice
function getHumanChoice() {
    let answer = prompt("Rock, Paper, Scissors")
    return answer.toLowerCase();
}

function playGame() {
    // declaring both human and computer score
    let humanScore = 0;
    let computerScore = 0;

    function playRound(cChoice, hChoice) {
        if (cChoice === hChoice) {
            console.log("Tie.");
        } else if (cChoice === "rock" && hChoice === "paper") {
            humanScore ++;
            console.log("Paper beats Rock");
        } else if (cChoice === "rock" && hChoice === "scissors") {
            computerScore ++;
            console.log("Rock beats Scissors.");
        } else if (cChoice === "paper" && hChoice === "rock") {
            computerScore++;
            console.log("Paper beats Rock.")
        } else if (cChoice === "paper" && hChoice === "scissors") {
            humanScore++;
            console.log("Scissors beats Paper.")
        } else if (cChoice === "scissors" && hChoice === "rock") {
            humanScore++;
            console.log("Rock beats Scissors.");
        } else if (cChoice === "scissors" && hChoice === "paper") {
            computerScore++;
            console.log("Scissors beats Paper.");
        }
    }

    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(computerChoice, humanChoice);
        alert(`Computer Score: ${humanScore}, Human Score: ${computerScore}`)
    }
    // Displaying final winner
    if (computerScore > humanScore) {
        alert("Computer wins.");
    } else if (humanScore > computerScore) {
        alert("Human wins.")
    } else {
        alert("Tie");   
    }
}

playGame();

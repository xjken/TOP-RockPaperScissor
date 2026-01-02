function getComputerChoice(){
    let randomNumber = Math.floor(Math.random()*10)%3;
    let computerChoice = "";
    if(randomNumber === 1){
        computerChoice =  "rock";
    } else if (randomNumber ===2){
        computerChoice =  "paper";
    } else{
        computerChoice= "scissor";
    }
    console.log("Computer chose " + computerChoice);
    return computerChoice;
}

function getHumanChoice(){
    return prompt("Choose: rock, paper, or scissor");
}


function playGame(round){
    let humanScore = 0;
    let computerScore = 0;

    function showScores(){
        return "Human = "+ humanScore +"\nComputer = "+computerScore;
    }

    function playRound(humanChoice, computerChoice){
        if (humanChoice === computerChoice){
            console.log("Draw!");
        } else {
            if(humanChoice === "rock"){
                if(computerChoice === "paper"){
                    computerScore++;
                    console.log("You lose! Paper beats rock!");
                }else if(computerChoice==="scissor"){
                    humanScore++;
                    console.log("You win! rock beats scissor!");
                }
            } else if (humanChoice === "paper"){
                if(computerChoice === "scissor"){
                    computerScore++;
                    console.log( "You lose! Scissor beats paper!");
                }else if(computerChoice === "rock"){
                    humanScore++;
                    console.log( "You Win! Paper beats rock!");
                }
            }  else if (humanChoice === "scissor"){
                if(computerChoice === "rock"){
                    computerScore++;
                    console.log("You lose! rock beats scissor!");
                }else if(computerChoice === "paper"){
                    humanScore++;
                    console.log("You Win! Scissor beats paper!");
                }
            }
        }
    }

    for(let i = 1; i<=round ;i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        console.log(showScores());
    }
}
playGame(5);
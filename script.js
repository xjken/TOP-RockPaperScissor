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

function getHumanChoice(x=1){
    if (x===1)
        return prompt("choice")
    else{
        return x
    }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    //return True if Human win, False if Human lost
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
        }else if (humanChoice === "paper"){
            if(computerChoice === "scissor"){
                computerScore++;
                console.log( "You lose! Scissor beats paper!");
            }else if(computerChoice === "rock"){
                humanScore++;
                console.log( "You Win! Paper beats rock!");
            }
        }else if (humanChoice === "scissor"){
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

function showScores(){
    console.log("Human = "+ humanScore +"\nComputer = "+computerScore)
}

function playGame(round){
    for(let i = 0; i<round ;i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        console.log(showScores());
    }
}
// playGame(1);


//INITIAL UI
const buttons = document.querySelectorAll('button');
const divHumanScore = document.querySelector('#humanScore');
const divComScore = document.querySelector('#comScore');

function handleClick(e){
    console.log("You chose: "+ e.target.id)
    playRound(e.target.id, getComputerChoice());
    refreshScoreboard();
    checkWin(3);
}

function refreshScoreboard(){
    divHumanScore.textContent = "Human Score: " + humanScore;
    divComScore.textContent = "Computer Score: " + computerScore;
}

buttons.forEach((button)=>{
    button.addEventListener("click", handleClick);
})

function checkWin(maxWin){
    if(humanScore === maxWin || computerScore === maxWin){
        console.log( humanScore === maxWin ? "HUMANITY PREVAIL" : "COMPUTER ERA");
        buttons.forEach((button)=>{
            button.removeEventListener("click", handleClick);
        })
    }
}


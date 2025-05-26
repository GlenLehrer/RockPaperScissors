console.log("Hello World");
console.log("-----------------------");
let humanScore = 0;
let computerScore = 0;
function getComputerChoice(){
    let choice = Math.floor(Math.random() * 3) + 1;
    switch(choice)
    {
        case 1:
            return "rock";
        case 2:
            return "paper";
        case 3:
        default:
            return "scissors";
    }
}
function getHumanChoice(){
    let userChoice = prompt("Choose Rock, Paper, or Scissors, or enter nothing to exit");
    switch(userChoice.toLowerCase())
    {
        case "rock":
        case "paper":
        case "scissors":
            console.log(`User Chose: ${userChoice.toLowerCase()}.`)
            return userChoice.toLowerCase();
        case "":
        case "-1":
            console.log("No Choice Made!");
            return "";
        default:
            if(confirm("Invalid Response!  Would you like to pick again?"))
            {
                return getHumanChoice();
            }
            else
            {
                console.log("No Choice Made!");
                return "";
            }
    }
}
function playRound(humanChoice, computerChoice){
    if(humanChoice == false)
    {
        console.log("No options picked by User.  No Game to Play!");
        return false;
    }
    humanChoice = humanChoice.toLowerCase();
    humanChoice = humanChoice.slice(0,1).toUpperCase() + humanChoice.slice(1);

    computerChoice = computerChoice.toLowerCase();
    computerChoice = computerChoice.slice(0,1).toUpperCase() + computerChoice.slice(1);

    if(humanChoice === computerChoice)
    {
        alert(`TIE! ${computerChoice} is the same as ${humanChoice}!`);
        console.log(`TIE! ${computerChoice} is the same as ${humanChoice}!`);
        humanScore++;
        computerScore++;
    }
    else if(humanChoice === "Rock")
    {
        if(computerChoice === "Scissors")
        {
            humanWon(humanChoice, computerChoice);
        }        
        if(computerChoice === "Paper")
        {
            humanLost(humanChoice, computerChoice);
        }
    }
    else if(humanChoice === "Paper")
    {
        if(computerChoice === "Rock")
        {
            humanWon(humanChoice, computerChoice)
        }
        if(computerChoice === "Scissors")
        {
            humanLost(humanChoice, computerChoice)
        }
    }
    else if(humanChoice === "Scissors")
    {
        if(computerChoice === "Paper")
        {
            humanWon(humanChoice, computerChoice)
        }
        if(computerChoice === "Rock")
        {
            humanLost(humanChoice, computerChoice)
        }
    }
}
function humanWon(humanChoice, computerChoice){
    alert(`You WON! Your ${humanChoice} beats the Computer's ${computerChoice}!`);
    console.log(`You WON! Your ${humanChoice} beats the Computer's ${computerChoice}!`);
    humanScore++;
}
function humanLost(humanChoice, computerChoice){
    alert(`Loss! Computer's ${computerChoice} beats your ${humanChoice}!`);
    console.log(`Loss! Computer's ${computerChoice} beats your ${humanChoice}!`);
    computerScore++;
}
function playGame()
{
    for(let i = 0; i < 5; i++)
    {
        if(playRound(getHumanChoice(), getComputerChoice()) === false)
        {
            console.log("User is done playing!")
            return;
        }
        console.log("5 rounds complete!")
    }
}
playGame();
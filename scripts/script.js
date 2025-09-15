"use strict";

let humanWins = 0;
let humanDraws = 0;
let humanLosses = 0;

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
/*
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
*/
function playRound(humanChoice, computerChoice){

    if(humanChoice === computerChoice)
    {
        document.getElementById("Message").textContent = `TIE! ${computerChoice} is the same as ${humanChoice}!`
        humanDraws++;
        document.getElementById("draws").textContent = `Draws: ${humanDraws}`;

    }
    else if(humanChoice === "rock")
    {
        if(computerChoice === "scissors")
        {
            humanWon(humanChoice, computerChoice);
        }        
        if(computerChoice === "paper")
        {
            humanLost(humanChoice, computerChoice);
        }
    }
    else if(humanChoice === "paper")
    {
        if(computerChoice === "rock")
        {
            humanWon(humanChoice, computerChoice)
        }
        if(computerChoice === "scissors")
        {
            humanLost(humanChoice, computerChoice)
        }
    }
    else if(humanChoice === "scissors")
    {
        if(computerChoice === "paper")
        {
            humanWon(humanChoice, computerChoice)
        }
        if(computerChoice === "rock")
        {
            humanLost(humanChoice, computerChoice)
        }
    }
}
function humanWon(humanChoice, computerChoice){

    document.getElementById("Message").textContent = `You WON! Your ${humanChoice} beats the Computer's ${computerChoice}!`
    humanWins++;
    document.getElementById("wins").textContent = `Wins: ${humanWins}`;
}
function humanLost(humanChoice, computerChoice){

    document.getElementById("Message").textContent = `Loss! Computer's ${computerChoice} beats your ${humanChoice}!`
    humanLosses++;
    document.getElementById("losses").textContent = `Losses: ${humanLosses}`;
}
function playGame()
{
    //for(let i = 0; i < 5; i++)
    //{
    //    if(playRound(getHumanChoice(), getComputerChoice()) === false)
    //    {
    //        console.log("User is done playing!")
    //        return;
    //    }
    //    console.log("5 rounds complete!")
    //}
}

window.onload = (event) => {

    document.getElementById("btnRock").addEventListener("click", () => { playRound("rock", getComputerChoice()) });
    document.getElementById("btnPaper").addEventListener("click", () => { playRound("paper", getComputerChoice()) });
    document.getElementById("btnScissors").addEventListener("click", () => { playRound("scissors", getComputerChoice()) });

    document.getElementById("btnRock").style.visibility =  "visible";
    document.getElementById("btnPaper").style.visibility =  "visible";
    document.getElementById("btnScissors").style.visibility =  "visible";
};

//playGame();
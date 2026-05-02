
const result = document. querySelector(".result")
const humanScore = document.querySelector("#human-score")
const machineScore = document.querySelector("#machine-score")

let humanScoreNumber = 0
let machineScoreNumber = 0


const GAME_OPTIONS= {

ROCK: 'rock',
PAPER: 'paper',
SCISSORS: 'scissors'


}

const options = [ GAME_OPTIONS.ROCK, GAME_OPTIONS.PAPER, GAME_OPTIONS.SCISSORS ]

const humanPlay = (humanChoise) => 

{ 
    
    playGame( humanChoise, machinePlay())
    console.log(humanChoise) 
   
}

const machinePlay = () => {

const machineChoise = Math.floor(Math.random(options) * 3 )

console.log(options[machineChoise])

return options[machineChoise]

}


const playGame = (human, machine) => {

if (human === machine) {
    
result.innerHTML = 'Você empatou!'

}

else if( (human === GAME_OPTIONS.ROCK && machine === GAME_OPTIONS.SCISSORS) || (human === GAME_OPTIONS.SCISSORS && machine === GAME_OPTIONS.PAPER) || (human === GAME_OPTIONS.PAPER && machine === GAME_OPTIONS.ROCK) ){

result.innerHTML = 'Você ganhou!'
humanScoreNumber++
humanScore.innerHTML = humanScoreNumber
    
}

else{

result.innerHTML = 'Você perdeu!'
machineScoreNumber++
machineScore.innerHTML = machineScoreNumber

}


}


/*

rock -> scissors -> paper

*/

document.addEventListener("keydown", () => {

if(event.key === '1'){

const humanChoise = GAME_OPTIONS.ROCK

playGame( humanChoise, machinePlay())


}

else if(event.key === '2'){


const humanChoise = GAME_OPTIONS.PAPER

playGame( humanChoise, machinePlay())


}


else if(event.key === '3'){


const humanChoise = GAME_OPTIONS.SCISSORS

playGame( humanChoise, machinePlay())


}







})













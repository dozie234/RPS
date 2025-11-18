const dsiplayScore = document.querySelector('.para')
// get computers move
function computer(){
    //create a variable randomNumber  = math.random() in order for us to get random numbers
 const  randomNumber = Math.random()
 // create an empty var for computerMove
    let computerMove = ''
  // now get computerMove using the randomNumber
  if(randomNumber >=0 && randomNumber < 1/3){
    computerMove = 'rock'
  }else if(randomNumber >=0 && randomNumber < 1/2){
    computerMove = 'paper'
  }else if(randomNumber >=0 && randomNumber < 1){
    computerMove = 'scissors'
  }
  return computerMove
}


// lets create an object that saves the score
let score ={
    wins:0,
    loss:0,
    tie:0
}

// Now lets create a function that coampres the computer and player moves

function Playgame(PlayerMove){
let result =''
 const computerMove = computer()
 if(PlayerMove === 'rock'){
    if(computerMove === 'rock'){
        result = 'Tie'
    }else if(computerMove === 'paper'){
        result ='You loose'
    }else if(computerMove === 'scissors'){
        result = 'You win'
    }
 }else if(PlayerMove === 'paper'){
    if(computerMove === 'rock'){
        result = 'You win'
    }else if(computerMove === 'paper'){
        result = 'Tie'
    }else if(computerMove === 'scissors'){
        result = 'You loose'
    }
 }else if(PlayerMove === 'scissors'){
    if(computerMove === 'rock'){
        result = 'You loose'
    }else if(computerMove === 'paper'){
        result = 'You win'
    }else if (computerMove === 'scissors'){
        result = 'Tie'
    }
 }
 // now using the result we increas eour score
   if(result === 'You win'){
    score.wins+=1
   }else if(result === 'You loose'){
    score.loss+=1
   }else if(result === 'Tie'){
    score.tie+=1
   }
   dsiplayScore.innerHTML = `Wins: ${score.wins}, loss: ${score.loss}, Ties: ${score.tie}`
   console.log(result)
}

function Reset(){
    score.wins =0
    score.loss =0
    score.tie =0
    dsiplayScore.innerHTML = `Wins: ${score.wins}, loss: ${score.loss}, Ties: ${score.tie}`
}
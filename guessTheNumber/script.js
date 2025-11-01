
const userInput = document.querySelector('.guess-input');
const form = document.querySelector('form');
let randomNumber = Math.round(Math.random()*100);
let result = document.querySelector('.result');
let allGuesses = document.querySelector('.all-guesses');
const submitBtn = document.querySelector('.submit-btn');
const startGameBtn = document.querySelector('.start-game-btn');

let allGuessesArray = [];
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const userInputValue = parseInt(userInput.value);
    if(userInputValue > randomNumber){
        result.innerText = "Too High :( ";
    }
    else if(userInputValue < randomNumber){
        result.innerText = "Too Low :(";
    }
    else{
        result.innerText = "You got it...Congrats!!!  :)";
        startGameBtn.disabled = false;
        submitBtn.disabled = true;
    }

    allGuessesArray.push(userInputValue);
    allGuesses.innerText = "Your Guesses: " + allGuessesArray.join(', ');
    userInput.value = '';
    //form.reset()     -->  this syntax also work same as above one
    if (allGuessesArray.length === 10 && userInputValue != randomNumber) {
        result.innerText = `You lost! The number was ${randomNumber}`;
        submitBtn.disabled = true;
        startGameBtn.disabled = false;
        userInput.disabled = true;
      }
})

startGameBtn.addEventListener('click', () =>{
    allGuesses.innerText = '';
    result.innerText = '';
    allGuessesArray= [];
    startGameBtn.disabled = true;
    submitBtn.disabled = false;
    userInput.disabled = false;
    randomNumber = Math.round(Math.random()*100);
})


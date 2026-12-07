//Selecting elements from the page (html)
const wordDisplay = document.querySelector(".word-display");
const guessesText = document.querySelector(".guesses-text b");
const keyboardDiv = document.querySelector(".keyboard");
const hangmanImage = document.querySelector(".hangman-box img");
const gameModal = document.querySelector(".game-modal");
const playAgainBtn = gameModal.querySelector("button");

//Initialize the game variables
let currentWord, correctLetters, wrongGuessCount;
const maxGuesses = 6;

//function to reset the game
const resetGame = () => {
    correctLetters = [];
    wrongGuessCount = 0;
    hangmanImage.src= "images/hangman-0.svg";
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
    //create the empty letter slots
    wordDisplay.innerHTML = currentWord.split("").map(() => `<li class="letter"></li>`).join("");
    // enable keyboard buttons
    keyboardDiv.querySelectorAll("button").forEach(btn => btn.disabled = false);
    // Hide the game modal
    gameModal.classList.remove("show");
}

//function to get a random word and set up the game
const getRandomWord = () => {
    //picking a random word and hint from your word list/array
    const {word, hint} = wordList[Math.floor(Math.random() * wordList.length)];
    //set the current word and update the hint
    currentWord = word;
    document.querySelector(".hint-text b").innerText = hint;
    //call reset game
    resetGame();
}



//function to handle the end of game window
const gameOver =  (isVictory) => {
    //show the game over modal with win or loss
    const modalText = isVictory ? `You found the word! Dang it!:` : 'Womp Womp! The Correct word was:';
    gameModal.querySelector("img").src = `images/${isVictory ? 'lost' : 'victory'}.gif`;
    gameModal.querySelector("h4").innerText = isVictory ? 'Aw, man. You got it.' : 'Game Over! HAHAHAHAH!:';
    gameModal.querySelector("p").innerHTML = `${modalText} <b>${currentWord}</b>`;
    gameModal.classList.add("show");
}

//creating a for loop to display our keyboard buttons
for (let i = 97; i <= 122; i++) {
    const button = document.createElement("button");
    button.innerText = String.fromCharCode(i);
    keyboardDiv.appendChild(button);
    //event listener for clicking a key
    button.addEventListener("click", (e) => initGame(e.target, String.fromCharCode(i)));
    
}

//function to handle the game logic when a letter is clicked
const initGame = (button, clickedLetter) => {
    //checking if the clicked letter is in the current word
    if (currentWord.includes(clickedLetter)) {
        //update the displayed letters if clicked is correct'
        [...currentWord].forEach((letter, index) =>{
            if (letter === clickedLetter) {
                correctLetters.push(letter);
                wordDisplay.querySelectorAll("li")[index].innerText = letter;
                wordDisplay.querySelectorAll("li")[index].classList.add("guessed");
            }
        });
    }else{
        //update wrongGuess count and hangman image if letter is incorrect
        wrongGuessCount++;
        hangmanImage.src = `images/hangman-${wrongGuessCount}.svg`;
    }
    //disable the clicked button so it can't be clicked again
    button.disabled = true;
    //update the displayed guess count 
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;


    //check if the game should end
    if(wrongGuessCount === maxGuesses) return gameOver(false);
    if (correctLetters.length === currentWord.length) return gameOver(true);

    
}





//Startin the game with a random word
getRandomWord();


//add event listener for the play again button
playAgainBtn.addEventListener("click", getRandomWord)


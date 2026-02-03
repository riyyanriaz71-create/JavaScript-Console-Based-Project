// Assignment 9: Number Guessing Game
function startGame() {
    console.log("--- Welcome to the Number Guessing Game! ---");
    
    // 1. Computer ek random number sochega 1 se 10 ke beech
    let secretNumber = Math.floor(Math.random() * 10) + 1;
    let attempts = 0;
    let guessedCorrectly = false;

    // 2. Loop ka istemal (Jab tak user sahi guess na kar le)
    while (!guessedCorrectly) {
        let userInput = prompt("1 se 10 ke darmiyan koi number guess karein (Ya 'cancel' likh kar game khatam karein):");

        // Game khatam karne ke liye
        if (userInput === null || userInput.toLowerCase() === 'cancel') {
            console.log("Game khatam! Agli baar phir koshish karein.");
            break;
        }

        let guess = parseInt(userInput);
        attempts++;

        // 3. Conditions ka istemal (Check karna)
        if (guess === secretNumber) {
            console.log("Mubarak ho! Aapne " + attempts + " koshishon mein sahi number guess kar liya.");
            guessedCorrectly = true;
        } else if (guess > secretNumber) {
            console.log("Aapka guess thoda bada hai. Dobara koshish karein!");
        } else if (guess < secretNumber) {
            console.log("Aapka guess thoda chota hai. Dobara koshish karein!");
        } else {
            console.log("Baraye meharbani sirf number likhein.");
        }
    }
}

// Game shuru karne ke liye function call
startGame();
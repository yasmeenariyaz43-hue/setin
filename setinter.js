let intervalId;
let secondsRemaining;

// Function to stop the countdown and print a message
function stopCountdown(message) {
    clearInterval(intervalId);
    intervalId = null; // Clear the stored ID
    console.log(message);
}

// Function to start the countdown
function startCountdown(initialSeconds) {
    secondsRemaining = initialSeconds;

    console.log(`Remaining time:${secondsRemaining} seconds`);

    intervalId = setInterval(() => {
        secondsRemaining--;
        console.log(`Remaining time: ${secondsRemaining} seconds`);

        if (secondsRemaining <= 0) {
            stopCountdown("Countdown Complete!");
        }
    }, 1000);
}

// Add keydown listener to stop the timer early
// This runs asynchronously in the browser environment, fulfilling the use of both async mechanisms
document.addEventListener('keydown', function(event) {
    // We use the key 's' as suggested in the prompt
    if ((event.key === 's' || event.key === 'S') && intervalId) {
        stopCountdown("Countdown stopped early by user input!");
    }
});

// Prompt the user for input (browser environment function)
const userInput = prompt("Enter a number of seconds to count down:");
const seconds = parseInt(userInput, 10);

if (!isNaN(seconds) && seconds > 0) {
    startCountdown(seconds);
} else {
    console.log("Invalid input. Please enter a positive number.");
}


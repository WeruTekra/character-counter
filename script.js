console.log("Hello character counter");

// PSEUDOCODE

// START

// Get the textarea
// Get the elements that display the character count

// When the user types in the text area
// Get the text from the textarea
// Count the number of characters in the text
// Display the character count

// END



// Get the html elements
const LIMIT = 150;

const textInput = document.getElementById("text-input");
const count = document.getElementById("count");
const warning = document.getElementById("warning");
const textarea = document.getElementById("text-input");


// Create a function to be updated when counting the characters

function updateCounter() {

    const length = textInput.value.length;
    const remaining = LIMIT - length;

    count.textContent = length + " / " + LIMIT

    // condition
    if (length === 0) {

        warning.textContent = "";
        warning.style.color = "";
        textarea.style.borderColor = "#ddd";

    } else if (remaining < 0) {

        warning.textContent = Math.abs(remaining) + " Characters over the limit";
        warning.style.color = "blue";
        textarea.style.borderColor = "red";
        count.style.color = "green";

    } else {
        warning.textContent = "";
        warning.style.color = "";
        textarea.style.borderColor = "pink"
        count.style.color = "brown";

    }
}

textInput.addEventListener("input", updateCounter);

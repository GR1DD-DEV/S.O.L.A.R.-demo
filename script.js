
/* =================================
   S.O.L.A.R. AI SYSTEM
   JAVASCRIPT FUNCTIONALITY
================================= */

// CLOCK AND DATE

function updateClock() {

    const now = new Date();

    const clock = document.getElementById("clock");
    const date = document.getElementById("date");

    clock.textContent = now.toLocaleTimeString();

    date.textContent = now.toLocaleDateString(
        undefined,
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );
}

updateClock();
setInterval(updateClock, 1000);


// CHAT SYSTEM

const input = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");
const chatWindow = document.getElementById("chat-window");


// ADD MESSAGE TO CHAT

function addMessage(sender, message, className) {

    const messageElement = document.createElement("div");

    messageElement.className = "message " + className;

    messageElement.textContent = sender + ": " + message;

    chatWindow.appendChild(messageElement);

    chatWindow.scrollTop = chatWindow.scrollHeight;
}


// SEND COMMAND

function sendMessage() {

    const message = input.value.trim();

    if (message === "") {
        return;
    }

    addMessage(
        "YOU",
        message,
        "user-message"
    );

    input.value = "";

    processCommand(message);
}


// BASIC COMMAND PROCESSING

function processCommand(message) {

    const command = message.toLowerCase();

    const status = document.getElementById("ai-status");
    const coreStatus = document.querySelector(".core-status");

    status.textContent = "PROCESSING";
    coreStatus.textContent = "COMMAND RECEIVED";

    setTimeout(function() {

        if (command.includes("hello")) {

            addMessage(
                "S.O.L.A.R.",
                "Hello! System is operational.",
                "system-message"
            );

        }

        else if (command.includes("time")) {

            addMessage(
                "S.O.L.A.R.",
                "Current time: " + new Date().toLocaleTimeString(),
                "system-message"
            );

        }

        else if (command.includes("date")) {

            addMessage(
                "S.O.L.A.R.",
                "Today's date: " + new Date().toLocaleDateString(),
                "system-message"
            );

        }

        else if (command.includes("status")) {

            addMessage(
                "S.O.L.A.R.",
                "Interface operational. AI connection not configured.",
                "system-message"
            );

        }

        else {

            addMessage(
                "S.O.L.A.R.",
                "Command received. AI connection is not configured yet.",
                "system-message"
            );

        }

        status.textContent = "OFFLINE";
        coreStatus.textContent = "AWAITING COMMAND";

    }, 500);
}


// BUTTON EVENT

sendButton.addEventListener(
    "click",
    sendMessage
);


// KEYBOARD EVENT

input.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            sendMessage();
        }

    }
);


// INITIALIZATION

console.log("S.O.L.A.R. interface initialized.");


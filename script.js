const startBtn = document.getElementById("startBtn");
const statusText = document.getElementById("status");
const userText = document.getElementById("userText");
const assistantText = document.getElementById("assistantText");

// Speech Recognition
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "en-US";
recognition.interimResults = false;

// Text to Speech
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.rate = 1;
  speech.pitch = 1;
  speech.volume = 1;
  window.speechSynthesis.speak(speech);
}

// Start listening
startBtn.addEventListener("click", () => {
  recognition.start();
  statusText.innerText = "Listening...";
});

// On speech result
recognition.onresult = (event) => {
  const command = event.results[0][0].transcript.toLowerCase();
  userText.innerText = command;
  processCommand(command);
};

// Process Commands
function processCommand(command) {
  let response = "";

  // 🟢 Greetings
  if (
    command.includes("hi") ||
    command.includes("hello") ||
    command.includes("hey")
  ) {
    response = "Hello! How can I help you?";

  // 🕒 Time
  } else if (command.includes("what's the time")) {
    const time = new Date().toLocaleTimeString();
    response = `The current time is ${time}`;

  // 📅 Full Date
  } else if (command.includes("date today")) {
    const date = new Date().toDateString();
    response = `Today's date is ${date}`;

  // 📆 Day
  } else if (command.includes("day")) {
    const day = new Date().toLocaleString("en-US", { weekday: "long" });
    response = `Today is ${day}`;

  // 🌐 Open Websites
  } else if (command.includes("open instagram")) {
    response = "Opening Instagram";
    window.open("https://www.instagram.com", "_blank");

  } else if (command.includes("open facebook")) {
    response = "Opening Facebook";
    window.open("https://www.facebook.com", "_blank");

  } else if (command.includes("open youtube")) {
    response = "Opening YouTube";
    window.open("https://www.youtube.com", "_blank");

  } else if (command.includes("open whatsapp")) {
    response = "Opening WhatsApp";
    window.open("https://web.whatsapp.com", "_blank");

  } else if (command.includes("open twitter")) {
    response = "Opening Twitter";
    window.open("https://www.twitter.com", "_blank");

  } else if (command.includes("open linkedin")) {
    response = "Opening LinkedIn";
    window.open("https://www.linkedin.com", "_blank");

  } else if (command.includes("open github")) {
    response = "Opening GitHub";
    window.open("https://www.github.com", "_blank");

  } else if (command.includes("open spotify")) {
    response = "Opening Spotify";
    window.open("https://www.spotify.com", "_blank");

  } else if (command.includes("open netflix")) {
    response = "Opening Netflix";
    window.open("https://www.netflix.com", "_blank");

  } else if (command.includes("open amazon")) {
    response = "Opening Amazon";
    window.open("https://www.amazon.in", "_blank");

  } else if (command.includes("open gmail")) {
    response = "Opening Gmail";
    window.open("https://mail.google.com", "_blank");

  } else if (command.includes("open calculator")) {
    response = "Opening Calculator";
    window.open("https://www.google.com/search?q=calculator", "_blank");

  // 🔍 Search
  } else if (command.includes("search")) {
    const query = command.replace("search", "").trim();
    response = `Searching for ${query}`;
    window.open(`https://www.google.com/search?q=${query}`, "_blank");

  // ❌ Fallback
  } else {
    response = "Sorry, I didn't understand that. Please try again.";
  }

  assistantText.innerText = response;
  speak(response);
  statusText.innerText = "Click the button and speak";
}

// Error handling
recognition.onerror = () => {
  statusText.innerText = "Error occurred. Please try again.";
};

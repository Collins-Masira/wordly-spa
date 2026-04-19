const form = document.getElementById("search-form");
const input = document.getElementById("word-input");
const resultDiv = document.getElementById("result");
const errorMessage = document.getElementById("error-message");
const savedList = document.getElementById("saved-words");

let savedWords = [];

// 📌 Event Listener (Requirement)
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const word = input.value.trim();
  fetchWord(word);
});

// 📌 Fetch API (Requirement)
function fetchWord(word) {
  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then(res => {
      if (!res.ok) throw new Error("Word not found");
      return res.json();
    })
    .then(data => displayResult(data[0]))
    .catch(err => showError(err.message));
}

// 📌 Display Results (Requirement)
function displayResult(data) {
  errorMessage.classList.add("hidden");

  const meanings = data.meanings[0];

  resultDiv.innerHTML = `
    <h2>${data.word}</h2>
    <p><strong>Part of Speech:</strong> ${meanings.partOfSpeech}</p>
    <p><strong>Definition:</strong> ${meanings.definitions[0].definition}</p>
    <p><strong>Example:</strong> ${meanings.definitions[0].example || "N/A"}</p>
    <p><strong>Synonyms:</strong> ${meanings.synonyms.join(", ") || "None"}</p>
    <button onclick="saveWord('${data.word}')">Save Word</button>
  `;
}

// 📌 Error Handling (Requirement)
function showError(message) {
  resultDiv.innerHTML = "";
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

// 📌 Save Words Feature
function saveWord(word) {
  if (!savedWords.includes(word)) {
    savedWords.push(word);
    updateSavedWords();
  }
}

// 📌 Update UI Dynamically
function updateSavedWords() {
  savedList.innerHTML = "";

  savedWords.forEach(word => {
    const li = document.createElement("li");
    li.textContent = word;
    li.classList.add("saved");
    savedList.appendChild(li);
  });
}

// 🎨 Dynamic Styling Feature (Requirement)
document.body.addEventListener("dblclick", () => {
  document.body.classList.toggle("dark-mode");
});
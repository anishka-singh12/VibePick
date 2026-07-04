const moodCards = document.querySelectorAll(".mood-card");
const resultTitle = document.getElementById("result-title");
const resultContainer = document.getElementById("result-container");
const saveBtn = document.getElementById("save-btn");
const favoritesContainer = document.getElementById("favorites-container");
const moodInput = document.getElementById("mood-input");
const detectBtn = document.getElementById("detect-btn");
const detectedText = document.getElementById("detected-text");
const shuffleBtn = document.getElementById("shuffle-btn");
const clearBtn = document.getElementById("clear-btn");
const toast = document.getElementById("toast");
const themeToggle = document.getElementById("theme-toggle");


let currentVibe = null;

const vibeData = {
  happy: {
    
    theme: "linear-gradient(135deg, #ffe5ec, #ffc2d1)",
    movie: "Zindagi Na Milegi Dobara",
    music: "Feel-good pop playlist",
    outfit: "Bright top with relaxed denim",
    activity: "Go out for a walk or meet a friend",
    food: "Ice cream or waffles",
    quote: "Happiness grows when you share it."
  },

  sad: {
    theme: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
    movie: "The Pursuit of Happyness",
    music: "Soft acoustic songs",
    outfit: "Oversized hoodie and comfy pants",
    activity: "Journal your thoughts or take rest",
    food: "Warm soup or chocolate",
    quote: "It is okay to feel low. Better days come slowly."
  },

  chill: {
     theme: "linear-gradient(135deg, #ede9fe, #ddd6fe)",
    movie: "Yeh Jawaani Hai Deewani",
    music: "Lo-fi beats",
    outfit: "Loose tee and joggers",
    activity: "Make coffee and watch something light",
    food: "Hot chocolate",
    quote: "Slow days are also productive in their own way."
  },

  stressed: {
    theme: "linear-gradient(135deg, #ccfbf1, #99f6e4)",
    movie: "Dear Zindagi",
    music: "Calm instrumental music",
    outfit: "Soft cotton outfit",
    activity: "Take a 10-minute breathing break",
    food: "Fruit bowl or tea",
    quote: "You do not have to solve everything at once."
  },

  productive: {
    theme: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
    movie: "The Social Network",
    music: "Deep focus playlist",
    outfit: "Clean minimal outfit",
    activity: "Use a 25-minute focus timer",
    food: "Coffee and light snacks",
    quote: "Small progress is still progress."
  },

  bored: {
    theme: "linear-gradient(135deg, #ffedd5, #fed7aa)",
    movie: "Jumanji",
    music: "Random upbeat mix",
    outfit: "Experimental outfit combo",
    activity: "Try a new recipe or clean your desk",
    food: "Maggie or popcorn",
    quote: "Boredom is just creativity waiting to start."
  },

  romantic: {
   theme: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
    movie: "La La Land",
    music: "Romantic soft playlist",
    outfit: "Soft pastel outfit",
    activity: "Watch a rom-com or write a sweet note",
    food: "Strawberries or dessert",
    quote: "Some moments feel like songs."
  },

  party: {
     theme: "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
    movie: "Dil Chahta Hai",
    music: "Dance party playlist",
    outfit: "Statement top with accessories",
    activity: "Plan a fun night with friends",
    food: "Pizza or mocktails",
    quote: "Good vibes are better when shared."
  }
};

moodCards.forEach(function(card) {
  card.addEventListener("click", function() {
    const selectedMood = card.dataset.mood;
    showVibe(selectedMood);
    setActiveCard(card);
  });
});

function showVibe(mood) {
  const vibe = vibeData[mood];

  currentVibe = {
    mood: mood,
    ...vibe
  };

  document.body.style.background = vibe.theme;

  resultTitle.textContent = `Your ${capitalize(mood)} Vibe`;

  resultContainer.innerHTML = `
    <div class="result-card">
      <h3>🎬 Movie</h3>
      <p>${vibe.movie}</p>
    </div>

    <div class="result-card">
      <h3>🎧 Music</h3>
      <p>${vibe.music}</p>
    </div>

    <div class="result-card">
      <h3>👗 Outfit</h3>
      <p>${vibe.outfit}</p>
    </div>

    <div class="result-card">
      <h3>✨ Activity</h3>
      <p>${vibe.activity}</p>
    </div>

    <div class="result-card">
      <h3>🍿 Food</h3>
      <p>${vibe.food}</p>
    </div>

    <div class="result-card">
      <h3>💬 Quote</h3>
      <p>${vibe.quote}</p>
    </div>
  `;

  saveBtn.style.display = "inline-block";
  shuffleBtn.style.display = "inline-block";

  document.getElementById("result").scrollIntoView({
    behavior: "smooth"
  });
}

function setActiveCard(selectedCard) {
  moodCards.forEach(function(card) {
    card.classList.remove("active");
  });

  selectedCard.classList.add("active");
}

saveBtn.addEventListener("click", function() {
  if (currentVibe === null) {
    alert("Please pick a mood first.");
    return;
  }

  let savedVibes = JSON.parse(localStorage.getItem("savedVibes")) || [];

  savedVibes.push(currentVibe);

  localStorage.setItem("savedVibes", JSON.stringify(savedVibes));

  displayFavorites();

  showToast("Vibe saved successfully ✨");
});

function displayFavorites() {
  let savedVibes = JSON.parse(localStorage.getItem("savedVibes")) || [];

  if (savedVibes.length === 0) {
    favoritesContainer.innerHTML = `<p class="empty-text">No saved vibes yet.</p>`;
    clearBtn.style.display = "none";
    return;
  }
    clearBtn.style.display = "inline-block";

  favoritesContainer.innerHTML = "";

  savedVibes.forEach(function(vibe, index) {
    const card = document.createElement("div");
    card.classList.add("favorite-card");

    card.innerHTML = `
      <h3>${capitalize(vibe.mood)} Vibe</h3>
      <p><strong>Movie:</strong> ${vibe.movie}</p>
      <p><strong>Music:</strong> ${vibe.music}</p>
      <p><strong>Outfit:</strong> ${vibe.outfit}</p>
      <p><strong>Quote:</strong> ${vibe.quote}</p>
      <button class="delete-btn" onclick="deleteFavorite(${index})">Delete</button>
    `;

    favoritesContainer.appendChild(card);
  });
}

function deleteFavorite(index) {
  let savedVibes = JSON.parse(localStorage.getItem("savedVibes")) || [];

  savedVibes.splice(index, 1);

  localStorage.setItem("savedVibes", JSON.stringify(savedVibes));

  displayFavorites();
  showToast("Favorite deleted");
}

detectBtn.addEventListener("click", function() {
  detectMoodFromText();
});

moodInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    detectMoodFromText();
  }
});

function detectMoodFromText() {
  const text = moodInput.value.toLowerCase().trim();

  if (text === "") {
    detectedText.textContent = "Please type how you feel first.";
    return;
  }

  let detectedMood = null;

  if (
    text.includes("happy") ||
    text.includes("excited") ||
    text.includes("great") ||
    text.includes("good") ||
    text.includes("joy")
  ) {
    detectedMood = "happy";
  } else if (
    text.includes("sad") ||
    text.includes("low") ||
    text.includes("cry") ||
    text.includes("upset") ||
    text.includes("lonely")
  ) {
    detectedMood = "sad";
 } else if (
  text.includes("stress") ||
  text.includes("stressed") ||
  text.includes("tired") ||
  text.includes("exhausted") ||
  text.includes("pressure") ||
  text.includes("anxious") ||
  text.includes("anxiety") ||
  text.includes("irritated") ||
  text.includes("annoyed") ||
  text.includes("annoying") ||
  text.includes("angry") ||
  text.includes("frustrated") ||
  text.includes("mad") ||
  text.includes("overwhelmed")
) {
  detectedMood = "stressed";
}
   else if (
    text.includes("study") ||
    text.includes("work") ||
    text.includes("focus") ||
    text.includes("productive") ||
    text.includes("motivated")
  ) {
    detectedMood = "productive";
  } else if (
    text.includes("bored") ||
    text.includes("boring") ||
    text.includes("nothing") ||
    text.includes("lazy")
  ) {
    detectedMood = "bored";
  } else if (
    text.includes("love") ||
    text.includes("romantic") ||
    text.includes("crush") ||
    text.includes("date")
  ) {
    detectedMood = "romantic";
  } else if (
    text.includes("party") ||
    text.includes("dance") ||
    text.includes("fun") ||
    text.includes("celebrate")
  ) {
    detectedMood = "party";
  } else if (
    text.includes("calm") ||
    text.includes("peace") ||
    text.includes("relax") ||
    text.includes("chill")
  ) {
    detectedMood = "chill";
  }
   if (detectedMood === null) {
  detectedText.textContent = "Sorry, I could not detect the mood. Try words like happy, sad, tired, bored, romantic, or party.";
  return;
}
  detectedText.textContent = `Detected mood: ${capitalize(detectedMood)}`;
   
  showVibe(detectedMood);

  moodCards.forEach(function(card) {
    if (card.dataset.mood === detectedMood) {
      setActiveCard(card);
    }
  });
}


function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
shuffleBtn.addEventListener("click", function() {
  const moods = ["happy", "sad", "chill", "stressed", "productive", "bored", "romantic", "party"];

  const randomIndex = Math.floor(Math.random() * moods.length);
  const randomMood = moods[randomIndex];

  showVibe(randomMood);

  moodCards.forEach(function(card) {
    if (card.dataset.mood === randomMood) {
      setActiveCard(card);
    }
  });
});

clearBtn.addEventListener("click", function() {
  localStorage.removeItem("savedVibes");
  displayFavorites();
  showToast("All favorites cleared 🗑️");
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(function() {
    toast.classList.remove("show");
  }, 2000);
}

themeToggle.addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
    showToast("Dark mode enabled 🌙");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
    showToast("Light mode enabled ☀️");
  }
});

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️";
} else {
  themeToggle.textContent = "🌙";
}

displayFavorites();
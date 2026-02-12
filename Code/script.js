let reload = document.querySelector(".reload");
reload.addEventListener("click", () => {
  click.play();
});

let box = document.querySelector(".box");
let container = document.querySelector(".container");
let value = 60;
let letters;
outNumber = 0;
let speed = 300;
let speeddown = 300;
let wrong = 0;
let correct = 0;
let scoreNumber = 0;
let speak = false;
let click = new Audio("../audio/Click.wav");
let speakbtn = document.querySelector(".speak");
let moving = false;
let scoreRank = false;
let actualLpm = 0;
let current = false;
let wpm = 0;
let zero = true;
let PressSpace = false;

// listen to speak on / off
speakbtn.addEventListener("click", () => {
  if (speak == false) {
    speakbtn.src = "../image/172536_reload_icon.png";
    click.play();
    return (speak = true);
  } else {
    speakbtn.src = "../image/reload.svg";
    click.play();
    return (speak = false);
  }
});

// Listen when dropdown changes
document.querySelector("#select").addEventListener("change", () => {
  // Reset everything for the new category
  timeMin = 0;
  actualLpm = 0;
  document.querySelector("#time").innerHTML = "0";
  scoreRank = true;
  current = true;
  outNumber = 0;
  moving = true;
  currentBox = 0;
  container.innerHTML = ""; // remove old words
  currentIndex = 0; // reset letter index
  createBox(randomWord()); // create a new box from the newly selected object
  if (scoreRank == true) {
    wrong = 0;
    document.querySelector(".incorrect").innerHTML = wrong;
    scoreRank = false;
  }
  click.play();
  document.querySelector(".select").style.display = "none";
});

// Words object (first 20)
let words = {
  1: "the", 2: "be", 3: "and", 4: "of", 5: "a",
  6: "in", 7: "to", 8: "have", 9: "it", 10: "I",
  11: "that", 12: "for", 13: "you", 14: "he", 15: "with",
  16: "on", 17: "do", 18: "say", 19: "this", 20: "they"
};

// C++ object (first 20)
let cpp = {
  1: "int", 2: "float", 3: "double", 4: "char", 5: "bool",
  6: "void", 7: "long", 8: "short", 9: "signed", 10: "unsigned",
  11: "const", 12: "static", 13: "extern", 14: "mutable", 15: "volatile",
  16: "auto", 17: "register", 18: "return", 19: "break", 20: "continue"
};

// Vocabulary object (first 20)
let vocabulary = {
  1: "Abandon / Leave / chhor dena", 2: "Acquire / Get / hasil karna",
  3: "Admire / Like / tarif karna", 4: "Adore / Love / dil se chaahna",
  5: "Alert / Watchful / hoshiyar", 6: "Allow / Permit / ijaazat dena",
  7: "Amend / Fix / behtar banana", 8: "Analyze / Study / tajziya karna",
  9: "Announce / Declare / elan karna", 10: "Appear / Show / nazar aana",
  11: "Approach / Come near / qareeb aana", 12: "Approve / Accept / manzoori dena",
  13: "Argue / Disagree / behas karna", 14: "Arrange / Organize / tartib dena",
  15: "Assist / Help / madad karna", 16: "Assume / Suppose / farz karna",
  17: "Attach / Join / jorna", 18: "Attempt / Try / koshish karna",
  19: "Attract / Pull / kheenchna", 20: "Avoid / Escape / bachna"
};

// JavaScript object (first 20)
let javaScript = {
  1: "function", 2: "console", 3: "return", 4: "if", 5: "else",
  6: "while", 7: "for", 8: "break", 9: "continue", 10: "switch",
  11: "case", 12: "const", 13: "let", 14: "var", 15: "true",
  16: "false", 17: "null", 18: "undefined", 19: "NaN", 20: "object"
};


function createBox(word) {
  let letters = word;
  let div = document.createElement("div");
  div.className = "box";
  container.append(div);
  letters.forEach((e) => {
    let p = document.createElement("pre");
    p.className = "letter";
    div.append(p);
    p.innerHTML = e;
    if (PressSpace == true) {
      PressSpace = false;
    } else {
      PressSpace = true;
    }
  });
}

function randomWord() {
  let dropdown = document.querySelector("#select");
  let dropDownValues = dropdown.value; // value from dropdown
  let randomNumber = Math.floor(1 + Math.random() * 20); // random key (1-20)
  let selectedObj;

  let lowerCase = vocabulary[randomNumber].replaceAll("/", ",");

  // Pick the right object based on dropdown
  if (dropDownValues === "javaScript") {
    selectedObj = javaScript;
  } else if (dropDownValues == "cpp") {
    selectedObj = cpp;
  } else if (dropDownValues == "python") {
    selectedObj = words;
  } else if (dropDownValues == "vocabulary") {
    selectedObj = vocabulary;
  } else if (dropDownValues == "lower") {
    selectedObj = lowerCase;
  } else {
    return ["Please select the option on Dropdown"];
  }

  let word;

  // Get the word
  if (selectedObj == vocabulary) {
    word = selectedObj[randomNumber].replaceAll("/", ",");
  } else if (selectedObj == lowerCase) {
    word = lowerCase.toLowerCase();
  } else {
    word = selectedObj[randomNumber];
  }
  if (!word) word = selectedObj[1]; // fallback

  // Speak the word
  if (speak == true) {
    let message = new SpeechSynthesisUtterance(word);
    message.rate = 0.7;
    message.pitch = 0;
    speechSynthesis.speak(message);
  }

  // Return as an array of characters
  return word.split("");
}

let currentIndex = 0;
let currentBox = 0;
let Number = 0;

window.addEventListener("keydown", (key) => {
  let presskey = key.key.toString();
  letters = document
    .getElementsByClassName("box")
    [currentBox].querySelectorAll(".letter");
  const letter = letters[currentIndex].innerHTML;
  let font = "";
  if (letter == "&amp;") {
    font = "&";
  }
  if (letter == "&lt;") {
    font = "<";
  }
  if (letter == "&gt;") {
    font = ">";
  }
  //Change color
  let length = letters.length;
  let lastIndex = length - 1;
  if (
    (letter == presskey && letters[currentIndex].style.color == "") ||
    font == presskey
  ) {
    //correct
    if (letter == " ") {
      letters[currentIndex].style.backgroundColor = "#00ff7f";
      wpm++;
    } else {
      letters[currentIndex].style.backgroundColor = "#00ff7f";
    }
    //one by one
    letters[currentIndex].style.color = "black";
    currentIndex++;
    speeddown--;
    correct++;
    actualLpm++;
  } else {
    //worng
    if (presskey != "Shift") {
      let audio = new Audio("../audio/Error.wav");
      audio.play();
      letters[currentIndex].style.backgroundColor = "#ff4c4c";
      wrong++;
    }
  }

  //create new box
  if (letters[lastIndex].style.color == "black") {
      createBox(randomWord());
      speeddown++;
      speeddown++;
      wpm++;
  }

  //remove last box
  if (length == currentIndex) {
    document.querySelectorAll(".box")[currentBox].style.display = "none";
    currentIndex = 0;
    currentBox++;
    boxMoving(currentBox);
  }
  scoreNum(wrong, correct, scoreNumber);
});

//by defult------------------/

function byDefult() {
  createBox(randomWord());                                    
}
byDefult();

let Lcurrentword =
  document.getElementsByClassName("box")[currentBox].querySelectorAll(".letter")
    .length - 1;

function acceleration() {
  let value;
  let length = document
    .querySelectorAll(".box")
    [currentBox].innerHTML.replaceAll(`<pre class="letter">`, "")
    .replaceAll(`</pre>`, "")
    .replaceAll(`<pre class="letter" style="color: black;">`, "").length;
  return length;
}

let position;
let cont;

function boxMoving(currentword) {
  let persent = 0;

  setInterval(() => {
    if (moving == true) {
      persent = 0;
      moving = false;
    }

    persent++;
    if (persent > value) {
      return persent;
    }
    // gameover
    if (outNumber == 7) {
      document.querySelector(".gameover").style.zIndex = "1";
      let out = new SpeechSynthesisUtterance("game Over");
      SpeechSynthesis(out);
      document.querySelector("#correct").style.zIndex = "11";
      document.querySelector(".incorrect").style.zIndex = "11";
      document.querySelector("#score").style.zIndex = "11";
      x = true;
    }

    position = document.querySelectorAll(".box")[currentBox].style.top;
    document.querySelectorAll(".box")[currentword].style.top = `${persent}%`;
    document.querySelectorAll(".box")[currentword].style.top;
    // -----------------------------------------
    // if you late
    let length = document
      .querySelectorAll(".box")
      [currentBox].innerHTML.replaceAll(`<pre class="letter">`, "")
      .replaceAll(`</pre>`, "")
      .replaceAll(`<pre class="letter" style="color: black;">`, "").length;
    let currentLetters = document
      .querySelectorAll(".box")
      [currentBox].innerHTML.replaceAll(`<pre class="letter">`, "")
      .replaceAll(`</pre>`, "")
      .replaceAll(`<pre class="letter" style="color: black;">`, "");

    late(position, currentBox, length, currentLetters);
    
  }, speeddown + (acceleration() + 1) + 11 * (acceleration() + 4));
}

boxMoving(currentBox);

function late(position, currentplate, letterLength, currentLetters) {
  let lastletterIndex = letterLength - 1;
  let lastletter = currentLetters[lastletterIndex];

  //to stop any action in box
  if (position == `${value - 1}%`) {
    if (current == true) {
      createBox(randomWord());
    }
    value--;
    value--;
    value--;
    value--;
    value--;
    value--;
    value--;
    outNumber++;
    document.querySelectorAll(".box")[currentBox].style.backgroundColor =
      "#43566b";
    currentIndex = 0;
    speeddown++;
    if (current == true) {
      currentBox++;
      boxMoving(currentBox);
    }
    speeddown++;
    let audio = new Audio("/clone project/Typing Game/audio/Error.wav");
    audio.play();
  }
}

//score

let correctw = document.querySelector("#correct");
let incorrectw = document.querySelector(".incorrect");
let scoresw = document.querySelector("#score");
let lpms = document.querySelector("#lpm");
let timeMins = document.querySelector("#time");
let actualLpms = document.querySelector("#actual");
let wpms = document.querySelector("#wpm");

let rank = 0;
let timeMin = 0;

function scoreNum(wrongs, corrects, score) {
  if (scoreRank == true) {
    correct = 0;
    wrong = 0;
    corrects = 0;
    wrongs = 0;
    document.querySelector(".incorrect").innerHTML = wrongs;
    scoreRank = false;
  }
  correctw.innerHTML = corrects;
  incorrectw.innerHTML = wrongs;
  scoresw.innerHTML = score;
  rank = Math.floor(correct / (wrong + 1));

  if (rank > 0) {
    scoresw.innerHTML = rank;
  }
}

//LPM---WPM

setInterval(() => {
  timeMin++;
  timeMins.innerHTML = timeMin;
  actualLpms.innerHTML = actualLpm;
  wpms.innerHTML = wpm;
  wpm = 0;
  if (rank > 0) {
    lpms.innerHTML = rank;
  }
  if (actualLpm == 0 && zero == true) {
    alert(`After one min score is zero '0'`);
    x = false;
  }
  actualLpm = 0;
}, 60000);

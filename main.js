//make hint letter carry over the next try automaticly
let revealedLetters = []; // store { index: 0, letter: 'a' }


//Setting game options
let numbersOfTries=6;
let currentTry=1;
//number of hints
let numberOfHints=2;
//manage the word to guess
let wordToGuess="";
let words = [
  "sun", "cat", "dog", "pen", "car", "map", "cup", "egg", "key", "box",
  "moon", "star", "fish", "tree", "rain", "book", "door", "ball", "milk", "game",
  "apple", "chair", "table", "stone", "house", "cloud", "smile", "light", "tiger", "horse",
  "magic", "dream", "ocean", "river", "music", "planet", "flower", "animal", "school", "garden"
];

wordToGuess=words[Math.floor(Math.random()*words.length)].toLowerCase();
console.log(wordToGuess);
let numberOfLetters=wordToGuess.length;
//message area to show lose or win
let messageArea=document.querySelector(".message");

//manage hints
const hintButton=document.querySelector(".hint");
hintButton.querySelector("span").innerHTML=numberOfHints;
//handle hints
hintButton.addEventListener("click",function(){
     const letterIndex=Math.floor(Math.random()*numberOfLetters);
        const inputField=document.querySelector(`#guess-${currentTry}-letter${letterIndex+1}`);
        
    if(numberOfHints>0 && inputField.disabled===false){
        //reveal a letter in the word
       inputField.value=wordToGuess[letterIndex];
        numberOfHints--;
        hintButton.querySelector("span").innerHTML=numberOfHints;

        //store the revealed letter and its index
        revealedLetters.push({ index: letterIndex, letter: wordToGuess[letterIndex] });
        //disable the hint button if no hints left
        if(numberOfHints===0){
            hintButton.disabled=true;
        }
        //disable the input field that have the hint
        inputField.disabled=true;
        //focus the the first empty input field in the current try
        for(let i=1;i<=numberOfLetters;i++){
            const currentInput=document.querySelector(`#guess-${currentTry}-letter${i}`);
            if(currentInput.disabled===false){
                currentInput.focus();
                break;
            }
        }
    }
});

//generate input according to the tries number and the size of the word
function generateInput(){
    const inputsContainer=document.querySelector(".inputs");
    for(let i=1;i<=numbersOfTries;i++){
        const tryDiv=document.createElement("div");
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML=`<span>Try${i}</span>`;
        //make the first try input active(work) and the others try input no(that dependt the the active try)
        if(i !==1) tryDiv.classList.add("disabled-inputs");
        
      for(let j=1;j<=numberOfLetters;j++){
        //create inputs
        const input=document.createElement("input");
        input.setAttribute("maxlength","1");
        input.setAttribute("type","text");
         input.id=`guess-${i}-letter${j}`;
         tryDiv.appendChild(input);
      }
inputsContainer.appendChild(tryDiv);

      }  

inputsContainer.childNodes[0].childNodes[1].focus();
//Disable all inputs except the first one
const allInputs=document.querySelectorAll(".disabled-inputs input");
   allInputs.forEach((input)=>{input.disabled=true;});

//add focus to the next try input after finishing the current try input
const inputs=document.querySelectorAll("input");
inputs.forEach((input, index) => {
  // when typing, move to the next enabled input
  input.addEventListener("input", function() {
    let nextIndex = index + 1;
    while (nextIndex < inputs.length && inputs[nextIndex].disabled) {
      nextIndex++; // skip disabled inputs
    }
    if (nextIndex < inputs.length) {
      inputs[nextIndex].focus();
    }
  });

  // when using arrows or backspace
  input.addEventListener("keydown", function(e) {
    const currentIndex = Array.from(inputs).indexOf(e.target);
 if (e.key === "Enter") {
    e.preventDefault();          // prevent default Enter behavior
    guessButton.focus();         // move focus to the Check button
    return;                      // stop further processing
}

    if (e.key === "ArrowLeft") {
      let prevIndex = currentIndex - 1;
      while (prevIndex >= 0 && inputs[prevIndex].disabled) {
        prevIndex--; // skip disabled backwards
      }
      if (prevIndex >= 0) {
        inputs[prevIndex].focus();
      }
    } 
    else if (e.key === "ArrowRight") {
      let nextIndex = currentIndex + 1;
      while (nextIndex < inputs.length && inputs[nextIndex].disabled) {
        nextIndex++; // skip disabled forwards
      }
      if (nextIndex < inputs.length) {
        inputs[nextIndex].focus();
      }
    } 
    else if (e.key === "Backspace") {
      if (e.target.value === "") {
        let prevIndex = currentIndex - 1;
        while (prevIndex >= 0 && inputs[prevIndex].disabled) {
          prevIndex--; // skip disabled backwards
        }
        if (prevIndex >= 0) {
          inputs[prevIndex].focus();
        }
      } else {
        e.target.value = "";
      }
    }
  });
});

   
}
//handle guesses
const guessButton=document.querySelector(".check");

guessButton.addEventListener("click", handleGuesses);
function handleGuesses(){
    // check if any input is empty
  for(let i=1; i<=numberOfLetters; i++){
    const inputfield = document.querySelector(`#guess-${currentTry}-letter${i}`);
    if(inputfield.value.trim() === ""){
      alert("Please fill all boxes before checking!");
      inputfield.focus();
      return; // stop here, don’t check the word
    }
  }
let successGuess=true; 
for(let i=1;i<=numberOfLetters;i++){
    //the letter in the input
    const inputfield=document.querySelector(`#guess-${currentTry}-letter${i}`);
    const letter=inputfield.value.toLowerCase();
    //the actual letter in the word
    const actualLetter=wordToGuess[i-1];
    //check if the letter is correct and in the right place
    if(letter===actualLetter){
        //correct letter in the correct place
        inputfield.classList.add("yes-in-place");
        //store the letter and the index in revealedLetters if not already stored
        if (!revealedLetters.some(item => item.index === i - 1)) {
            revealedLetters.push({ index: i - 1, letter: letter });
        }
    }else if(wordToGuess.includes(letter)&& letter!==""){
        //correct letter but in the wrong place
        inputfield.classList.add("not-in-place");
        successGuess=false;
    }else{
        //wrong letter
        inputfield.classList.add("no");
        successGuess=false;
    }
}
//check if the user win or lose
if(successGuess){
    messageArea.innerHTML=`You win! The word is <span>${wordToGuess.toUpperCase()}</span>`;
    hintButton.disabled=true;
    if(numberOfHints===2){messageArea.innerHTML+="Perfect! You didn't use any hints.";}
    //disable all the inputs
    const allTries=document.querySelectorAll(".inputs > div");
   allTries.forEach((tryDiv)=>{tryDiv.classList.add("disabled-inputs");});
   //disable the button
   guessButton.disabled=true;
}else{
    //disable the current try inputs
    const currentTryDiv=document.querySelector(`.try-${currentTry}`);
    currentTryDiv.classList.add("disabled-inputs");
    const currentInputs=currentTryDiv.querySelectorAll("input");
    currentInputs.forEach((input)=>{input.disabled=true;});
    //check if the user lose
    if(currentTry===numbersOfTries){
        guessButton.disabled=true;
        messageArea.innerHTML=`You lose! The word is <span>${wordToGuess.toUpperCase()}</span>`;
    }else{currentTry++;
        const nextTryDiv=document.querySelector(`.try-${currentTry}`);
    if(nextTryDiv){
    nextTryDiv.classList.remove("disabled-inputs");
}
    const allInputs=nextTryDiv.querySelectorAll("input");
    allInputs.forEach((input,i)=>{
        //check if the index has a revealed letter
        const revealed = revealedLetters.find(item => item.index === i);

        if (revealed) {
            input.value = revealed.letter;
            input.disabled = true; // disable the input if it's a revealed letter
            input.classList.add("yes-in-place"); // optional: style revealed letters
        }else{input.disabled=false;
            input.value="";
        }
        });
for (let i = 0; i < allInputs.length; i++) {
        if (!allInputs[i].disabled) {
            allInputs[i].focus();
            break;
        }
    }
    

    }
    }

}

window.onload=function(){
    generateInput();
}
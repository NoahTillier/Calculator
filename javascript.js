let termOne = 0;
let fun = (x) => x;
let funTwo = (x) => x;
let clearing = false; 

/*Gets the location to display text*/
const display = document.querySelector("div.display");
const displayText = display.firstElementChild;

displayText.textContent = termOne;

/*Adds listeners to all number keys */
const buttons = document.querySelectorAll("div.numbers > div > button");

for(let i = 0; i < 10; i++){
    buttons[i].addEventListener("click", () => {
        logDigit(Number(buttons[i].textContent));
    })
}

function logDigit(digit){
    if(clearing){
        termOne = 0;
        clearing = false;
    }
    termOne *= 10;
    termOne += digit;
    displayText.textContent = termOne;
}

/*Adds listeners to all operator buttons */
const operators = document.querySelectorAll("div.operations > button");

for(let i = 0; i < 4; i++){
    operators[i].addEventListener("click", () => {
        operate(operators[i].textContent, termOne);
    })
}

function operate(symbol, term){
    if(clearing){
        funTwo = (x) => x;
    }
    switch (symbol){
        case "+" :
            val = funTwo(term);
            fun = (x) => val + x;
            funTwo = fun;
            break;
        case "-" :
            val = funTwo(term);
            fun = (x) => val - x;
            funTwo = fun;
            break; 
        case "*" :
            val = funTwo(term);
            fun = (x) => val * x;
            funTwo = fun;
            break;
        case "/" :
            val = funTwo(term);
            fun = (x) => val / x;
            funTwo = fun;
            break;
    }
    termOne = 0;
    displayText.textContent = termOne;
}

const equality = document.querySelector("div.equals");
equality.addEventListener("click", () => {
    equals();
})

function equals(){
    funTwo = (x) => x;
    if(clearing){
        fun = (x) => x;
    }
    termOne = fun(termOne);
    displayText.textContent = termOne;
    clearing = true;
}
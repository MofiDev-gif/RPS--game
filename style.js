const rockEl = document.querySelector('#rock')
const paperEl = document.querySelector('#paper')
const scissorsEl = document.querySelector('#scissors')
const showChoiceEl = document.querySelector('#show-choice')
const computerChoiceEl = document.querySelector('#computer-choice')
const resultEl = document.querySelector('#Result')

let computerChoice = ["rock", "paper", "scissors"]

let myChoice;
function updateMyChoice(choice) {
    showChoiceEl.textContent = "My Choice: " + choice

    let randomNumber = Math.floor(Math.random()*3)
    computerChoiceEl.textContent = "Computer Choice: " + computerChoice[randomNumber]

    let computerChoices = computerChoice[randomNumber]
    if(choice == computerChoices) {
        resultEl.textContent = "It's Draw"
        resultEl.style.color = "Blue"
    }

    else if(choice == "rock" && computerChoices == "scissors") {
        resultEl.textContent = "You Won!"
        resultEl.style.color = "Green"
    }

    else if(choice == "scissors" && computerChoices == "paper") {
        resultEl.textContent = "You Won!"
        resultEl.style.color = "Green"
    }

    else if(choice == "paper" && computerChoices == "rock") {
        resultEl.textContent = "You Won!"
        resultEl.style.color = "Green"
    }

    else{
        resultEl.textContent = "Hello, Loser!"
        resultEl.style.color = "Red"
    }
}


rockEl.addEventListener('click', function() {
    updateMyChoice("rock")
})

paperEl.addEventListener('click', function() {
    updateMyChoice("paper")
})

scissorsEl.addEventListener('click', function() {
    updateMyChoice("scissors")
})
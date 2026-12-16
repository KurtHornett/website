console.log("hello world");

function getComputerChoice () {
	let randint = Math.random();
	console.log(randint)
	let choice;
	if (randint < 0.33)
		choice = "rock"
	else if (randint < 0.66)
		choice = "paper"
	else
		choice = "scissors"
	return choice;
}

function getHumanChoice () {
	let human = prompt('Type a number \n1: rock \n 2: paper \n 3: scissors');
	let choice;
	console.log(human);
	if (human == 1)
		choice = 'rock'
	else if (human == 2)
		choice = 'paper'
	else
		choice = 'scissors'
	return choice;
}

function playRound (humanChoice, computerChoice) {
	humanChoice = humanChoice.toLowerCase();
	computerChoice = computerChoice.toLowerCase();
	choiceDict = { 'rock': 0, 'paper': 1, 'scissors': 2};
	winMap = 
		[['draw', 'lose', 'win'],
		 ['win', 'draw', 'lose'],
		 ['lose', 'win', 'draw']];
	outcome = winMap[choiceDict[humanChoice]][choiceDict[computerChoice]];
	console.log(outcome);
	console.log(`You ${outcome}! Player chose: ${humanChoice}, CPU chose: ${computerChoice}`);
	return outcome;
}

function playGame(rounds) {
	let humanScore = 0;
	let computerScore = 0;
	for (i = 0; i < rounds; i++) {
		humanChoice = getHumanChoice();
		computerChoice = getComputerChoice();
		outcome = playRound(humanChoice, computerChoice);
		switch (outcome) {
			case 'win':
				humanScore += 1;
				break;
			case 'lose':
				computerScore += 1;
				break;
		};
	};
	return [humanScore, computerScore];
}

let scores = playGame(5);
console.log(`Final Score
Player: ${scores[0]}
CPU: ${scores[1]}`);

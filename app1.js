let userScore = 0;
let comScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#userScore");
const comScorePara = document.querySelector("#comScore");


const genCompChoice = () =>{
    const options = ["stone","paper","scissor"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
}
const drawGame = () => {
    console.log("game was draw.");
    msg.innerText = "game is draw";
};
 const showWinner = (userWin) => {
        if(userWin){
            console.log("you will win !");
            msg.innerText = "You win !";
            userScore++; 
            userScorePara.innerText = userScore;
        }else{
            console.log("you lose");
            msg.innerText = "You lose !";
            comScore++; 
            comScorePara.innerText = comScore;
        }
    }

const playGame = (userChoice) => {
    console.log("userchoice =",userChoice);
    const comChoice = genCompChoice();
    console.log("compchoice =",comChoice);

    if(userChoice === comChoice){
        drawGame();
    }else
    {
        let userWin = true;
        if(userChoice === "stone" ){
           userWin = comChoice === "paper" ? false : true;
        }else if (userChoice === "paper"){
            userWin = comChoice === "scissor" ? false : true;
        } else{
            userWin = comChoice === "stone" ? false : true;
        }
        showWinner(userWin);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame (userChoice);
    });
});


  
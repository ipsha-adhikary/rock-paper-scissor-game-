let userScore=0;
let compScore=0;
const choices = document.querySelectorAll(".choice");
const msg= document.querySelector('#msg');
const userScorePara= document.querySelector("#user-score");
const compScorePara= document.querySelector("#comp-score");




//generate randome options according to their indexing 
const generateCompchoice = () => {
    const options = ["rock", "paper" , "scissor"];
    const randomIdx = Math.floor(Math.random() * 3) ;
    return options[randomIdx];
}

//draw condition
const drawGame = () => {
    console.log("it's a draw!");
    msg.innerText = 'Its a draw!';
    msg.style.backgroundColor = 'gray';

}


 // shows who's winner you / comp
const showWinner = (userwin,computerChoice,userChoice) =>{
    if(userwin==true){
        console.log('you win');
        userScore++;
        userScorePara.innerText= userScore;
        msg.innerText = `you win! your ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = 'green';
    } else{
        console.log('computer win');
        compScore++;
        compScorePara.innerText= compScore;
        msg.innerText = `computer win! ${computerChoice} beats yours ${userChoice}`;
        msg.style.backgroundColor = 'red';

    }
}

//main function -> whole game logic
const playgame = (userChoice) => {

    //user choice
    console.log("user choice= ", userChoice);

    //generate computer choice
    const computerChoice = generateCompchoice();
    console.log( "Computer choice = " , computerChoice);
    

    //winner condition
    if(userChoice === computerChoice){
        //in case of draw
        drawGame();
    } else{
        //in case of finding a winner
        let userwin =true; 
        if(userChoice == "rock" ){
            //scissor, paper
            userwin = computerChoice ==="paper" ? false : true;
        }else if (userChoice == "paper") {
            //scissor, rock
            userwin = computerChoice === "scissor" ? false : true;
        } else{ //scissor
            //rock, paper
            userwin = computerChoice === "rock" ? false : true ;
        }


        //calling the function to show the winner
        showWinner(userwin,computerChoice,userChoice);
    }


}

//userchoice
choices.forEach((choice)=>{
    choice.addEventListener("click",() =>{
        const userChoice = choice.getAttribute("id");
        playgame(userChoice);
    });
});
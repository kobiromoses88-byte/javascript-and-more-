let randomNumber = Math.floor(Math.random()*10)+1;

function checkGuess(){
    let Userguess = document.getElementById("guess").value;
    if(Userguess == randomNumber){
        document.getElementById("message").innerHTML ="CORRECT YOU GOT IT RIGHT AND THE RANDOM WAS " + randomNumber;
    }else{
        document.getElementById("message").innerHTML ="WRONG GUESS AGAIN";
    }
}


console.log(randomNumber);

let buttons = document.querySelectorAll(".button");
let resetbtn = document.querySelector(".resetbtn");
let msg = document.querySelector(".msg");
let newbtn = document.querySelector(".newbtn");
let msgbox = document.querySelector(".msgbox");

let turnO = true;// true means turn of O and false means turn of X

const winPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]

]

const resetgame = () => {

    turnO = true;
    enableboxes();
    msgbox.classList.add("hide");

} 

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        if(turnO){  // player O turn

            button.innerText = "O";
            turnO = false;    // it is now false because next turn is of X

        }
        else{  // player X turn

            button.innerText = "X";
            turnO = true;

        }
        button.disabled = true;
        checkWinner(); 
    })

})

let disableboxes = () => {

    for( let button of buttons){

        button.disabled = true;

    }

}
let enableboxes = () => {

    for( let button of buttons){

        button.disabled = false;
        button.innerText = "";

    }

}

const showwinner = (winner) => {

    msg.innerText = `Congratulations!! The winner is ${winner}`;
    msgbox.classList.remove("hide");
    disableboxes();

}


let checkWinner = () => {

     
    for(let pattern of winPatterns){

        let pos1val = buttons[pattern[0]].innerText;
        let pos2val = buttons[pattern[1]].innerText;
        let pos3val = buttons[pattern[2]].innerText;

        if(pos1val != "", pos2val != "", pos3val != ""){

            if( pos1val == pos2val && pos2val == pos3val){

                showwinner(pos1val);
                
                

            }  
        }
    }
 }

newbtn.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);
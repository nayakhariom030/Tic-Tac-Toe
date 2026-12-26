let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newgamebtn = document.querySelector("#New-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0;

const winpattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetgame = () => {
    turnO = true;
    count = 0;
    enableboxes();
    msgcontainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click" , () => {
        if(turnO){
            box.innerText = "O";
             box.classList.add("O");
            turnO = false;
        }else{
            box.innerText = "X";
             box.classList.add("X");
            turnO = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();
        if(count == 9 && !isWinner){
            gameDraw();
        }
    });
});

const gameDraw = () => {
    msg.innerText = "Game was a Draw ! please try again";
    msgcontainer.classList.remove("hide");
    disablebtn();
};

const disablebtn = () => {
    for(let box of boxes){
        box.disabled = true ;
    }
}
const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("O", "X");
    }
}

const showWinner= (Winner) => {
    msg.innerText = `Congratulattions , Winner is ${Winner}`;
    msgcontainer.classList.remove("hide");
    disablebtn();
};

const checkWinner = () => {
    for(let pattern of winpattern){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val);
                return true;
            }
        }
    }
    return false;
};

newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
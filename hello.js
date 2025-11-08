let userscore=0;
let comscore=0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const yscore= document.querySelector("#yscore");
const cscore= document.querySelector("#cscore");


const compchoice=()=>{
    const a=["rock","paper","scissor"];
    const i = Math.floor( Math.random() * 3);
    return a[i]
}


const draw = ()=>{
   
        console.log("draw")
        msg.style.backgroundColor = "blue"
        msg.innerText ="ahh!! shit DRAW here we go again "
    }


const playgame=(usercid)=>{
 console.log("user choice =", usercid);
const computerchoice = compchoice();
 console.log("conputer choice =", computerchoice);

 if(usercid==computerchoice)
 {
    draw();

 }
 else{
     userwin= true;
    if(usercid=="rock")
    {
        if(computerchoice=="paper")
        {
            userwin= false;
        }
        else{
            userwin=true
        }
    }

   else if(usercid=="paper")
    {
        if(computerchoice=="scissor")
        {
            userwin= false;
        }
        else{
            userwin=true;
        }
    }

   else if(usercid=="scissor")
    {
        if(computerchoice=="rock")
        {
            userwin= false;
        }
        else{
            userwin=true;
        }
    }
 if(userwin)
 {  msg.innerText ="user won "
    console.log("user wins");
    msg.style.backgroundColor = "green"
    userscore++
    yscore.innerText= userscore;

 }
 else{
    msg.innerText = " computer wins, user lost "
    msg.style.backgroundColor = "red"
    console.log("user lost");
    comscore++;
    cscore.innerText= comscore;
    
 }



 }



 };

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click",()=>{
        let usercid= choice.getAttribute("id")
        // console.log("choice was clicked",usercid)
        playgame(usercid);
    });
});
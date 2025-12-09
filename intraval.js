const countDisplay = document.querySelector(".count-display");
const incrementBtn = document.querySelector(".increment");
const decrementBtn = document.querySelector(".decrement");
const resetbtn = document.querySelector(".resetcount");
let count = 0;
console.log(count);
let intraval ;

// update display count

let updateCounter = ()=>{
    countDisplay.textContent=count;
}


incrementBtn.addEventListener("click" , ()=>{
    clearInterval(intraval);
    intraval=setInterval(()=>{
        count++;
        updateCounter();
        countDisplay.style.color="green";
    },1000)
});


decrementBtn.addEventListener("click" , ()=>{
    clearInterval(intraval);
    intraval=setInterval(()=>{
        count--;
        updateCounter();
        countDisplay.style.color="red";

    },1000);
});

resetbtn.addEventListener("click", ()=>{
    clearInterval(intraval);
    count=0;
    updateCounter();
    countDisplay.style.color="#f1e101";
});



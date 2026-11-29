// Task 10: counter (Medium)
// Make a counter with three buttons.
//
// - Keep the number in a variable outside the listeners.
// - "+" adds 1, "-" removes 1, "Reset" sets 0.
// - The number never goes below 0.
//
// Expected result:
// "+" three times shows 3, then "-" shows 2.
// "Reset" shows 0, and "-" keeps it at 0.

// your code
let count = document.getElementById('count');

let counter =0;
let minus = document.getElementById('minus')
let plus = document.getElementById('plus')
plus.addEventListener('click', ()=>{
    ++counter
    count.textContent = counter;
})
minus.addEventListener('click', ()=>{
    if( counter == 0){count.textContent =0;}
    else{
        --counter
        count.textContent = counter;
    }
})
document.getElementById('reset').addEventListener('click', ()=>{
       count.textContent = 0;
})
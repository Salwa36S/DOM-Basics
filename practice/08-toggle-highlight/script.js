// Task 8: toggleHighlight (Easy)
// Every click turns the highlight of the card on or off.
//
// - Use classList.toggle with the class "highlight".
//
// Expected result:
// First click: the card turns yellow.
// Second click: the card is white again.

// your code
let butt = document.getElementById('toggle-btn')
butt.addEventListener('click' , ()=>{
    document.querySelector('.card').classList.toggle('highlight')
})
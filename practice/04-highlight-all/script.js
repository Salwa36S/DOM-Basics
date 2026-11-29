// Task 4: highlightAll (Easy)
// Highlight every card on the page.
//
// - Select all cards with querySelectorAll.
// - Use a loop and classList.add.
// - The class "highlight" is already in the CSS.
//
// Expected result:
// All three cards have a yellow background.

// your code
let cards =  document.querySelectorAll('.card');
for(const card of cards ){
    card.classList.add('highlight');
}
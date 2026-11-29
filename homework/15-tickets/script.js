// Task 15: tickets (Medium)
// Sell tickets until none are left.
//
// - There are 3 tickets at the start.
// - Every click sells one ticket and updates the text.
// - When no tickets are left: disable the button and change its text to "Sold out".
//
// Expected result:
// One click: "Tickets left: 2".
// Three clicks: "Tickets left: 0", the button is disabled and says "Sold out".

// your code
let left = document.getElementById('left')
let buybut = document.getElementById('buy')
let ticket = 3
buybut.addEventListener('click', () => {
  if (ticket > 0) {
    ticket--
    left.textContent = `Tickets left: ${ticket}`
  }

  if (ticket === 0) {
    buybut.disabled = true
    buybut.textContent = 'Sold out'
  }
})
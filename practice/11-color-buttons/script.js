// Task 11: colorButtons (Medium)
// Each button paints the box in its own color.
//
// - Select all buttons with querySelectorAll and add a listener to each one in a loop.
// - The button text is the color name, so you can use it as the value.
//
// Expected result:
// Click "green": the box is green and the paragraph shows "Color: green".
// The other buttons work the same way.

// your code
let box = document.getElementById('box')
let label = document.getElementById('label')
let colors = document.querySelectorAll('.color-btn')

for (const btn of colors) {
  btn.addEventListener('click', () => {
    const color = btn.textContent
    box.style.backgroundColor = color
    label.textContent = `Color: ${color}`
  })
}
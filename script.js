let count = 0;

let countDisplay = document.querySelector('#count');

const increaseButton = document.querySelector('#increaseButton');
const decreaseButton = document.querySelector('#decreaseButton');
const resetButton = document.querySelector('#resetButton');

increaseButton.addEventListener('click', function () {
  count = count + 1;
  countDisplay.textContent = count;
});

decreaseButton.addEventListener('click', function () {
  count = count - 1;
  countDisplay.textContent = count;
});

resetButton.addEventListener('click', function () {
  count = 0;
  countDisplay.textContent = count;
});

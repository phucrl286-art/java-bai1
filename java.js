let count = 0;

const countDisplay = document.getElementById("count-display");
const statusDisplay = document.getElementById("status-display");
const btnInc = document.getElementById("btn-inc");
const btnDec = document.getElementById("btn-dec");
const btnReset = document.getElementById("btn-reset");

function render() {
  countDisplay.textContent = count;

  if (count === 0) {
    statusDisplay.textContent = "Trạng thái: Số 0";
  } else if (count % 2 === 0) {
    statusDisplay.textContent = "Trạng thái: Số chẵn";
  } else {
    statusDisplay.textContent = "Trạng thái: Số lẻ";
  }
}

btnInc.addEventListener("click", function () {
  count++;
  render();
});

btnDec.addEventListener("click", function () {
  count--;
  render();
});

btnReset.addEventListener("click", function () {
  count = 0;
  render();
});

render();
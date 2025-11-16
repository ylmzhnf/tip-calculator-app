const billInput = document.querySelector("#bill-input");
const tipBtn = document.querySelectorAll(".tip-btn");
const peopleInput = document.querySelector("#people-input");
const customTipInput = document.querySelector("#custom-tip-input");

const tipAmountPerPersonOutput = document.querySelector(".amount-price");
const totalPerPersonOutput = document.querySelector(".total-price");

const resetBtn = document.querySelector(".reset-btn");

let billValue = 0;
let tipPercentage = 0;
let numberOfPeople = 0;

resetBtn.disabled = true;

function calculateTip() {

  const inputsValid= billValue >0 && numberOfPeople>0 && tipPercentage>=0;
  if (!inputsValid) {

    tipAmountPerPersonOutput.textContent = "$0.00";
    totalPerPersonOutput.textContent = "$0.00";
    
    return;
  }
  const tipDecimal = tipPercentage / 100;
  const totalTipAmount = billValue * tipDecimal;
  const grandTotal = billValue + totalTipAmount;
  const tipPerPerson = totalTipAmount / numberOfPeople;
  const totalPerPerson = grandTotal / numberOfPeople;

  tipAmountPerPersonOutput.textContent = `$${tipPerPerson.toFixed(2)}`;
  totalPerPersonOutput.textContent = `$${totalPerPerson.toFixed(2)}`;

  resetBtn.disabled = false;
}

billInput.addEventListener("input", () => {
  billValue = parseFloat(billInput.value) || 0;
  calculateTip();
});
peopleInput.addEventListener("input", () => {
  numberOfPeople = parseFloat(peopleInput.value) || 0;
  calculateTip();
});
customTipInput.addEventListener("input", () => {
  tipPercentage = parseFloat(customTipInput.value) || 0;
  calculateTip();
});
tipBtn.forEach(button => {button.addEventListener("click", () => {
  tipPercentage = parseFloat(button.dataset.tip);
  customTipInput.value = "";
  calculateTip();
})});

resetBtn.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "";
  customTipInput.value = "";

  tipAmountPerPersonOutput.textContent = "$0.00";
  totalPerPersonOutput.textContent = "$0.00";

  billValue = 0;
  tipPercentage = 0;
  numberOfPeople = 0;

   resetBtn.disabled = true;
});
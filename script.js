let currentNumber = "0"
let previousNumber = ""
let operator = null
let shouldResetScreen = false

function updateDisplay() {
  document.querySelector("#current").textContent = currentNumber
  document.querySelector("#previous").textContent = previousNumber
}

function pressNumber(number) {
  if (currentNumber === "0" || shouldResetScreen) {
    currentNumber = number
    shouldResetScreen = false
  } else {
    currentNumber += number
  }
  updateDisplay()
}

function setOperator(op) {
  previousNumber = currentNumber + " " + op
  operator = op
  shouldResetScreen = true
  updateDisplay()
}

function calculate() {
  const prev = parseFloat(previousNumber)
  const current = parseFloat(currentNumber)

  if (operator === "+") currentNumber = String(prev + current)
  if (operator === "-") currentNumber = String(prev - current)
  if (operator === "×") currentNumber = String(prev * current)
  if (operator === "÷") currentNumber = String(prev / current)

  previousNumber = ""
  operator = null
  shouldResetScreen = true
  updateDisplay()
}

function clearAll() {
  currentNumber = "0"
  previousNumber = ""
  operator = null
  updateDisplay()
}

function toggleSign() {
  currentNumber = String(parseFloat(currentNumber) * -1)
  updateDisplay()
}

function percentage() {
  currentNumber = String(parseFloat(currentNumber) / 100)
  updateDisplay()
}

function pressDecimal() {
  if (!currentNumber.includes(".")) {
    currentNumber += "."
  }
  updateDisplay()
}
const title = document.querySelector('h1');
const buttons = document.querySelectorAll('button');
const resetButton = document.querySelector('#resetButton');

let initialValue = 0;
let operatorValue = '';
let isWaiting = false;

function sendNumberValue(number) {
    // title.textContent = number;
    if (isWaiting) {
        title.textContent = number;
        isWaiting = false;
    }
    else {
        const displayValue = title.textContent;
        title.textContent = displayValue === '0' ? number : displayValue + number;
    }
}

function addDecimal() {
    if (!title.textContent.includes('.')) {
        title.textContent = `${title.textContent}.`
    }
}

function useOperator(operator) {
    const currentValue = Number(title.textContent);

    if (operatorValue && isWaiting) {
        operatorValue = operator;
        return;
    }

    if (!initialValue) {
        initialValue = currentValue;
    }
    else {
        const calculation = calc[operatorValue](initialValue, currentValue);
        title.textContent = calculation;
        initialValue = calculation;
    }
    isWaiting = true;
    operatorValue = operator;
}

const calc = {
    '/': (firstNumber, secondNumber) => firstNumber / secondNumber,
    '*': (firstNumber, secondNumber) => firstNumber * secondNumber,
    '+': (firstNumber, secondNumber) => firstNumber + secondNumber,
    '-': (firstNumber, secondNumber) => firstNumber - secondNumber,
    '=': (firstNumber, secondNumber) => secondNumber,
}

buttons.forEach((button) => {
    if (button.classList.length === 0) {
        button.addEventListener('click', () => {
            sendNumberValue(button.value);
        });
    }
    else if (button.classList.contains('operator')) {
        button.addEventListener('click', () => {
            useOperator(button.value);
        });
    }
    else if (button.classList.contains('decimal')) {
        button.addEventListener('click', addDecimal);
    }
});

function resetAll() {
    title.textContent = '0';
    initialValue = 0;
    operatorValue = '';
    isWaiting = false;
}

resetButton.addEventListener('click', resetAll);



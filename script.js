const display = document.getElementById('display');
const historyEl = document.getElementById('history');
let expression = '';
let justCalculated = false;

function updateDisplay() {
  display.textContent = expression || '0';
}

function appendValue(value) {
  if (justCalculated && /[0-9.]/.test(value)) {
    expression = '';
    historyEl.textContent = '';
    justCalculated = false;
  }
  if (justCalculated && /[+\-*/]/.test(value)) {
    justCalculated = false;
  }
  expression += value;
  updateDisplay();
}

function clearAll() {
  expression = '';
  historyEl.textContent = '';
  justCalculated = false;
  updateDisplay();
}

function backspace() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function percent() {
  try {
    const value = Function(`"use strict"; return (${expression || '0'})`)();
    expression = String(value / 100);
    updateDisplay();
  } catch {
    display.textContent = 'Erro';
  }
}

function calculate() {
  if (!expression) return;
  try {
    const result = Function(`"use strict"; return (${expression})`)();
    if (!isFinite(result)) throw new Error('Resultado inválido');
    historyEl.textContent = `${expression} =`;
    expression = String(result);
    justCalculated = true;
    updateDisplay();
  } catch {
    display.textContent = 'Erro';
    expression = '';
  }
}

document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;
    if (value) appendValue(value);
    else if (action === 'clear') clearAll();
    else if (action === 'backspace') backspace();
    else if (action === 'percent') percent();
    else if (action === 'equals') calculate();
  });
});

document.addEventListener('keydown', (event) => {
  if (/[0-9+\-*/.%]/.test(event.key)) appendValue(event.key);
  else if (event.key === 'Enter' || event.key === '=') calculate();
  else if (event.key === 'Backspace') backspace();
  else if (event.key === 'Escape') clearAll();
});

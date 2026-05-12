
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultDisplay = document.getElementById('result');
const errorDisplay = document.getElementById('error-message');
const opButtons = document.querySelectorAll('.op-btn');
const clearBtn = document.getElementById('clear-btn');
function calcular(operacao) {
    errorDisplay.textContent = "";
    const n1 = parseFloat(num1Input.value);
    const n2 = parseFloat(num2Input.value);
    if (isNaN(n1) || isNaN(n2)) {
        errorDisplay.textContent = "Por favor, insira números válidos nos dois campos.";
        resultDisplay.textContent = "---";
        return;
    }
    let resultado;
    switch (operacao) {
        case 'soma':
            resultado = n1 + n2;
            break;
        case 'subtracao':
            resultado = n1 - n2;
            break;
        case 'multiplicacao':
            resultado = n1 * n2;
            break;
        case 'divisao':
            if (n2 === 0) {
                errorDisplay.textContent = "Erro: Divisão por zero não permitida!";
                resultDisplay.textContent = "---";
                return;
            }
            resultado = n1 / n2;
            break;
        default:
            resultado = 0;
    }
    resultDisplay.textContent = resultado.toLocaleString('pt-BR');
}
opButtons.forEach(button => {
    button.addEventListener('click', () => {
        const operacao = button.getAttribute('data-op');
        calcular(operacao);
    });
});
clearBtn.addEventListener('click', () => {
    num1Input.value = "";
    num2Input.value = "";
    resultDisplay.textContent = "---";
    errorDisplay.textContent = "";
});
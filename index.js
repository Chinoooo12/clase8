function mostrarResultado(mensaje, esError = false) {
    const resultado = document.getElementById('resultado');
    resultado.textContent = mensaje;
    resultado.style.color = esError ? 'red' : 'green';
}

document.getElementById('calcular').addEventListener('click', function () {
    const input = document.getElementById('operacion').value.trim();
    try {
 
        if (input === "") {
            mostrarResultado("Por favor, ingresa una operación.", true);
            return;
        }
        
        if (/[^0-9+\-*/()., Mathsincoqrtanepx]/i.test(input.replace(/\s+/g, ''))) {
            mostrarResultado("Operación inválida.", true);
            return;
        }
  
        const operacion = input.replace(/,/g, '.');
        // Evaluar la operación
        let resultado = eval(operacion);
        if (typeof resultado === "number" && !isNaN(resultado) && isFinite(resultado)) {
            mostrarResultado("Resultado: " + resultado);
        } else {
            mostrarResultado("Operación inválida.", true);
        }
    } catch (e) {
        if (e instanceof SyntaxError || e instanceof ReferenceError) {
            mostrarResultado("Operación inválida.", true);
        } else if (e instanceof TypeError) {
            mostrarResultado("Error de tipo en la operación.", true);
        } else {
            mostrarResultado("Error desconocido.", true);
        }
    }
});


function aplicarFuncion(funcion) {
    const input = document.getElementById('operacion');
    let valor = input.value.trim().replace(/,/g, '.');
    if (valor === "") {
        mostrarResultado("Ingresa un número para la función.", true);
        return;
    }
    let num = Number(valor);
    if (isNaN(num)) {
        mostrarResultado("Entrada inválida para función.", true);
        return;
    }
    let resultado;
    switch (funcion) {
        case 'sin':
            resultado = Math.sin(num * Math.PI / 180);
            break;
        case 'cos':
            resultado = Math.cos(num * Math.PI / 180);
            break;
        case 'tan':
            resultado = Math.tan(num * Math.PI / 180);
            break;
        case 'sqrt':
            if (num < 0) {
                mostrarResultado("No se puede calcular la raíz cuadrada de un número negativo.", true);
                return;
            }
            resultado = Math.sqrt(num);
            break;
        case 'exp':
            resultado = Math.exp(num);
            break;
        default:
            mostrarResultado("Función no soportada.", true);
            return;
    }
    mostrarResultado("Resultado: " + resultado);
}
function reemplazarPotencias(expr) {
    return expr.replace(/(\d+(\.\d+)?|\([^)]+\))\s*\^\s*(\d+(\.\d+)?|\([^)]+\))/g, 'Math.pow($1,$3)');
}

document.getElementById('calcular').addEventListener('click', function () {
    let input = document.getElementById('operacion').value.trim();
    try {
        if (input === "") {
            mostrarResultado("Por favor, ingresa una operación.", true);
            return;
        }

        if (/[^0-9+\-*/^()., Mathsincoqrtanepx]/i.test(input.replace(/\s+/g, ''))) {
            mostrarResultado("Operación inválida.", true);
            return;
        }

        let operacion = input.replace(/,/g, '.');
        operacion = reemplazarPotencias(operacion);

        operacion = operacion.replace(/sqrt\s*\(/g, 'Math.sqrt(');

        let resultado = eval(operacion);
        if (typeof resultado === "number" && !isNaN(resultado) && isFinite(resultado)) {
            mostrarResultado("Resultado: " + resultado);
        } else {
            mostrarResultado("Operación inválida.", true);
        }
    } catch (e) {
        if (e instanceof SyntaxError || e instanceof ReferenceError) {
            mostrarResultado("Operación inválida.", true);
        } else if (e instanceof TypeError) {
            mostrarResultado("Error de tipo en la operación.", true);
        } else {
            mostrarResultado("Error desconocido.", true);
        }
    }
});
function aplicarFuncion(funcion) {
    const input = document.getElementById('operacion');
    let valor = input.value.trim().replace(/,/g, '.');
    if (valor === "") {
        mostrarResultado("Ingresa un número para la función.", true);
        return;
    }
    let num = Number(valor);
    if (isNaN(num)) {
        mostrarResultado("Entrada inválida para función.", true);
        return;
    }
    let resultado;
    switch (funcion) {
        case 'sin':
            resultado = Math.sin(num * Math.PI / 180);
            break;
        case 'cos':
            resultado = Math.cos(num * Math.PI / 180);
            break;
        case 'tan':
            resultado = Math.tan(num * Math.PI / 180);
            break;
        case 'sqrt':
            if (num < 0) {
                mostrarResultado("No se puede calcular la raíz cuadrada de un número negativo.", true);
                return;
            }
            resultado = Math.sqrt(num);
            break;
        case 'exp':
            resultado = Math.exp(num);
            break;
        case 'pow2':
            resultado = Math.pow(num, 2);
            break;
        default:
            mostrarResultado("Función no soportada.", true);
            return;
    }
    mostrarResultado("Resultado: " + resultado);
}

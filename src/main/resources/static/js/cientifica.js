let display = document.getElementById('display');
    let resultadoMostrado = false;

    // Función para agregar dígitos
    function setDigito(digito) {
        if (display.value === 'Error') {
            display.value = '';
            resultadoMostrado = false;
        }
        if (resultadoMostrado) {
            display.value = '';
            resultadoMostrado = false;
        }
        display.value = display.value + digito;
    }

    // Función para agregar operadores
    function setOperador(operador) {
        if (display.value === 'Error') {
            display.value = '';
            resultadoMostrado = false;
        }
        if (resultadoMostrado) {
            resultadoMostrado = false;
        }
        let ultimoCaracter = display.value.slice(-1);
        if (ultimoCaracter === '+' || ultimoCaracter === '-' || ultimoCaracter === '*' || ultimoCaracter === '/' || ultimoCaracter === '.') {
            display.value = display.value.slice(0, -1) + operador;
        } else {
            display.value = display.value + operador;
        }
    }

    // Función para borrar
    function borrar() {
        display.value = '';
        resultadoMostrado = false;
    }

    // Función para obtener resultado
    function obtenerResultado() {
        if (display.value === '' || display.value === 'Error') {
            display.value = '';
            resultadoMostrado = false;
            return;
        }
        try {
            let resultado = eval(display.value);
            if (!isFinite(resultado) || isNaN(resultado)) {
                display.value = 'Error';
                resultadoMostrado = false;
            } else {
                display.value = resultado;
                resultadoMostrado = true;
            }
        } catch (error) {
            display.value = 'Error';
            resultadoMostrado = false;
        }
    }

    // Función para calcular raíz cuadrada
    function calcularRaiz() {
        if (display.value === '' || display.value === 'Error') {
            display.value = '';
            resultadoMostrado = false;
            return;
        }
        if (resultadoMostrado) {
            resultadoMostrado = false;
        }
        try {
            let valor = eval(display.value);
            if (valor < 0) {
                display.value = 'Error';
                resultadoMostrado = false;
            } else {
                display.value = Math.sqrt(valor);
                resultadoMostrado = true;
            }
        } catch (error) {
            display.value = 'Error';
            resultadoMostrado = false;
        }
    }

    // Función para calcular potencia usando
    function calcularPotencia() {
        if (display.value === '' || display.value === 'Error') {
            display.value = '';
            resultadoMostrado = false;
            return;
        }
        if (resultadoMostrado) {
            resultadoMostrado = false;
        }

        // Usando prompt para obtener el exponente del usuario
        let exponente = prompt('Ingrese el exponente (potencia):', '2');

        // Si el usuario cancela el prompt, no hacer nada
        if (exponente === null) {
            return;
        }

        try {
            let base = eval(display.value);
            let exp = parseFloat(exponente);

            // Validar que el exponente sea un número válido
            if (isNaN(exp)) {
                display.value = 'Error';
                resultadoMostrado = false;
                return;
            }

            // para calcular la potencia
            let resultado = Math.pow(base, exp);

            if (!isFinite(resultado) || isNaN(resultado)) {
                display.value = 'Error';
                resultadoMostrado = false;
            } else {
                display.value = resultado;
                resultadoMostrado = true;
            }
        } catch (error) {
            display.value = 'Error';
            resultadoMostrado = false;
        }
    }

    // Función para calcular logaritmo base 10
    function calcularLog() {
        if (display.value === '' || display.value === 'Error') {
            display.value = '';
            resultadoMostrado = false;
            return;
        }
        if (resultadoMostrado) {
            resultadoMostrado = false;
        }
        try {
            let valor = eval(display.value);

            // Validar que el valor sea positivo (el logaritmo solo existe para números positivos)
            if (valor <= 0) {
                display.value = 'Error';
                resultadoMostrado = false;
            } else {
                // Usando Math.log10 para logaritmo base 10
                display.value = Math.log10(valor);
                resultadoMostrado = true;
            }
        } catch (error) {
            display.value = 'Error';
            resultadoMostrado = false;
        }
    }

    // Soporte para teclado
    document.addEventListener('keydown', function(event) {
        const key = event.key;

        if (/[0-9]/.test(key)) {
            setDigito(key);
        } else if (key === '.') {
            setOperador('.');
        } else if (key === '+') {
            setOperador('+');
        } else if (key === '-') {
            setOperador('-');
        } else if (key === '*') {
            setOperador('*');
        } else if (key === '/') {
            setOperador('/');
        } else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            obtenerResultado();
        } else if (key === 'Escape' || key === 'c' || key === 'C') {
            borrar();
        }
    });

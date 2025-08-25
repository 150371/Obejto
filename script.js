let currentLevel = 0;
let attemptsLeft = 3;
let shuffledLevelQuestions = [];
let currentQuestionIndex = 0;
let currentQuestion = null;

const allLevelsQuestions = [
    [
        { q: "¿Qué palabra clave se usa para iniciar un bucle 'for' en Java?", a: "for", hint: "Es la misma palabra que el tipo de bucle." },
        { q: "¿Cuántas partes principales tiene la declaración de un bucle 'for' (separadas por punto y coma)?", a: "3", hint: "Inicialización, condición y actualización." },
        { q: "Si un bucle 'for' dice `for (int i = 0; i < 5; i++)`, ¿cuántas veces se ejecutará el cuerpo del bucle?", a: "5", hint: "Contar desde 0 hasta 4." }
    ],
    [
        { q: "¿Qué palabra clave se usa para iniciar un bucle 'while' en Java?", a: "while", hint: "Es la misma palabra que el tipo de bucle." },
        { q: "¿Dónde se evalúa la condición de un bucle 'while' (al principio o al final)?", a: "Al principio", hint: "Se verifica antes de cada iteración." },
        { q: "Si la condición de un bucle 'while' nunca se vuelve falsa, ¿qué tipo de bucle se crea?", a: "Infinito", hint: "Nunca termina de ejecutarse." }
    ],
    [
        { q: "¿Qué palabra clave se usa para iniciar un bucle 'do-while' en Java?", a: "do", hint: "Comienza con 'do'." },
        { q: "¿Dónde se evalúa la condición de un bucle 'do-while' (al principio o al final)?", a: "Al final", hint: "Se ejecuta al menos una vez antes de verificar." },
        { q: "¿Cuántas veces se garantiza que se ejecutará un bucle 'do-while', incluso si la condición es falsa desde el inicio?", a: "1", hint: "Al menos una vez." }
    ],
    [
        { q: "¿Cuál será la salida de este código? `for (int i = 1; i <= 3; i++) { System.out.print(i + ' '); }`", a: "1 2 3 ", hint: "El bucle va de 1 a 3 inclusive. Nota el espacio al final." },
        { q: "¿Cuál será la salida de este código? `for (int i = 0; i < 2; i++) { System.out.print('X'); }`", a: "XX", hint: "El bucle se ejecuta para i=0 y i=1." },
        { q: "¿Cuál será la salida de este código? `for (int i = 5; i > 2; i--) { System.out.print(i); }`", a: "543", hint: "El bucle decrementa desde 5 hasta 3." }
    ],
    [
        { q: "¿Cuál será la salida? `int x = 0; while (x < 2) { System.out.print(x); x++; }`", a: "01", hint: "x se incrementa después de cada impresión." },
        { q: "¿Cuál será la salida? `int count = 3; while (count > 0) { System.out.print('*'); count--; }`", a: "***", hint: "Imprime un asterisco 3 veces." },
        { q: "¿Cuál será la salida? `int i = 1; while (i < 1) { System.out.print('A'); i++; }`", a: "", hint: "La condición es falsa desde el principio, el bucle no se ejecuta." }
    ],
    [
        { q: "¿Cuál será la salida? `int num = 5; do { System.out.print(num); num++; } while (num < 5);`", a: "5", hint: "Se ejecuta al menos una vez, luego la condición es falsa." },
        { q: "¿Cuál será la salida? `int a = 10; do { System.out.print('B'); a -= 5; } while (a > 0);`", a: "BB", hint: "Se ejecuta para a=10 (imprime B), a se vuelve 5. Luego para a=5 (imprime B), a se vuelve 0. La condición a>0 es falsa." },
        { q: "¿Cuál será la salida? `int i = 0; do { System.out.print(i); i++; } while (i < 3);`", a: "012", hint: "Imprime 0, 1, 2." }
    ],
    [
        { q: "¿Qué palabra clave se usa para salir inmediatamente de un bucle?", a: "break", hint: "Rompe el bucle." },
        { q: "¿Qué palabra clave se usa para saltar la iteración actual de un bucle y pasar a la siguiente?", a: "continue", hint: "Continúa con la siguiente iteración, ignorando el resto del código del bucle en esa iteración." },
        { q: "¿Cuál es la salida? `for (int i = 0; i < 3; i++) { if (i == 1) break; System.out.print(i); }`", a: "0", hint: "El bucle se detiene cuando i es 1." }
    ],
    [
        { q: "¿Cuál es la salida? `for (int i = 0; i < 2; i++) { for (int j = 0; j < 1; j++) { System.out.print('X'); } }`", a: "XX", hint: "El bucle interno se ejecuta una vez por cada iteración del externo." },
        { q: "¿Cuántas veces se imprimirá 'A' en este código? `for (int i = 0; i < 2; i++) { for (int j = 0; j < 2; j++) { System.out.print('A'); } }`", a: "4", hint: "2 iteraciones del externo * 2 iteraciones del interno = 4." },
        { q: "¿Cuál es la salida? `for (int i = 0; i < 2; i++) { System.out.print(i); for (int j = 0; j < 1; j++) { System.out.print('*'); } }`", a: "0*1*", hint: "El número 'i' se imprime una vez, luego el asterisco '*' se imprime una vez por cada iteración del bucle externo." }
    ],
    [
        { q: "¿Qué tipo de bucle es el más adecuado si sabes exactamente cuántas veces quieres repetir una acción?", a: "for", hint: "Es ideal cuando el número de iteraciones es conocido de antemano." },
        { q: "¿Qué tipo de bucle es el más adecuado si quieres repetir una acción mientras una condición sea verdadera, y la acción debe ejecutarse al menos una vez?", a: "do-while", hint: "Garantiza al menos una ejecución, incluso si la condición es falsa inicialmente." },
        { q: "¿Qué tipo de bucle es el más adecuado si quieres repetir una acción mientras una condición sea verdadera, y no estás seguro de cuántas veces se ejecutará?", a: "while", hint: "Se verifica la condición al principio y se repite mientras sea verdadera; puede no ejecutarse ninguna vez." }
    ],
    [
        { q: "¿Cuál es la salida? `for (int i = 1; i <= 3; i++) { for (int j = 1; j <= i; j++) { System.out.print(j); } }`", a: "112123", hint: "El bucle interno (j) depende del valor actual del bucle externo (i)." },
        { q: "¿Cuál es la salida? `int k = 0; while (k < 5) { if (k % 2 == 0) System.out.print('E'); k++; }`", a: "EEE", hint: "Solo imprime 'E' si 'k' es un número par (0, 2, 4)." },
        { q: "¿Cuántas veces se ejecuta el cuerpo del bucle? `int count = 0; for (int i = 0; i < 10; i += 2) { count++; }`", a: "5", hint: "Los valores de 'i' serán 0, 2, 4, 6, 8." }
    ]
];

const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const endScreen = document.getElementById('end-screen');
const levelDisplay = document.getElementById('levelDisplay');
const attemptsDisplay = document.getElementById('attemptsDisplay');
const questionDisplay = document.getElementById('questionDisplay');
const hintDisplay = document.getElementById('hintDisplay');
const answerInput = document.getElementById('answerInput');
const feedbackDisplay = document.getElementById('feedbackDisplay');
const endMessage = document.getElementById('endMessage');
const finalMessage = document.getElementById('finalMessage');
const gameContainer = document.getElementById('gameContainer');

function startGame() {
    currentLevel = 0;
    attemptsLeft = 3;
    startScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    loadLevel(currentLevel);
}

function loadLevel(level) {
    if (level >= allLevelsQuestions.length) {
        endGame(true);
        return;
    }

    currentLevel = level;
    attemptsLeft = 3;
    updateUI();

    shuffledLevelQuestions = [...allLevelsQuestions[currentLevel]];
    shuffleArray(shuffledLevelQuestions);
    currentQuestionIndex = 0;
    displayQuestion();
}

function displayQuestion() {
    if (currentQuestionIndex >= shuffledLevelQuestions.length) {
        shuffleArray(shuffledLevelQuestions);
        currentQuestionIndex = 0;
    }

    currentQuestion = shuffledLevelQuestions[currentQuestionIndex];
    questionDisplay.textContent = currentQuestion.q;
    hintDisplay.textContent = "Pista: " + currentQuestion.hint;
    hintDisplay.classList.add('hidden');
    answerInput.value = '';
    feedbackDisplay.classList.add('hidden');
    feedbackDisplay.classList.remove('fade-out', 'bg-red-700', 'bg-green-700');
    answerInput.focus();
}

function checkAnswer() {
    const userAnswer = answerInput.value.trim();
    const correctAnswer = currentQuestion.a.trim();

    if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
        feedbackDisplay.textContent = `¡Correcto! Has escapado del Nivel ${currentLevel + 1}.`;
        feedbackDisplay.classList.remove('hidden', 'bg-red-700');
        feedbackDisplay.classList.add('bg-green-700');
        feedbackDisplay.classList.add('fade-out');

        gameContainer.classList.add('success-effect');
        setTimeout(() => {
            gameContainer.classList.remove('success-effect');
        }, 800);

        setTimeout(() => {
            loadLevel(currentLevel + 1);
        }, 1500);
    } else {
        attemptsLeft--;
        updateUI();
        if (attemptsLeft > 0) {
            feedbackDisplay.textContent = `Incorrecto. Te quedan ${attemptsLeft} intentos.`;
            feedbackDisplay.classList.remove('hidden', 'bg-green-700');
            feedbackDisplay.classList.add('bg-red-700');
            feedbackDisplay.classList.remove('fade-out');

            gameContainer.classList.add('failure-effect');
            setTimeout(() => {
                gameContainer.classList.remove('failure-effect');
            }, 800);

            currentQuestionIndex++;
            setTimeout(() => {
                displayQuestion();
            }, 1500);
        } else {
            endGame(false);
        }
    }
}

function updateUI() {
    levelDisplay.textContent = currentLevel + 1;
    attemptsDisplay.textContent = attemptsLeft;
}

function endGame(win) {
    gameScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');
    if (win) {
        endMessage.textContent = "¡Felicidades! ¡Has escapado del Laberinto de Bucles!";
        endMessage.classList.remove('text-red-400');
        endMessage.classList.add('text-green-400');
        finalMessage.textContent = "¡Dominas los bucles de Java y has resuelto todos los acertijos!";
    } else {
        endMessage.textContent = "¡Juego Terminado!";
        endMessage.classList.remove('text-green-400');
        endMessage.classList.add('text-red-400');
        finalMessage.textContent = `Te quedaste sin intentos en el Nivel ${currentLevel + 1}. ¡No te rindas, inténtalo de nuevo!`;
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

document.getElementById('startButton').addEventListener('click', startGame);
document.getElementById('submitAnswerButton').addEventListener('click', checkAnswer);
document.getElementById('restartButton').addEventListener('click', startGame);
document.getElementById('showHintButton').addEventListener('click', () => {
    hintDisplay.classList.remove('hidden');
});
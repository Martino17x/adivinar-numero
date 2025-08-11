// Variables globales del juego
let randomNumber;
let maxNumber;
let attempts;
let playGame = false; // El juego no empieza hasta que se elige dificultad

// Seleccionamos los elementos del DOM
const difficultySelection = document.querySelector('#difficultySelection');
const gameArea = document.querySelector('#gameArea');
const gameInstruction = document.querySelector('#gameInstruction');

const submitButton = document.querySelector('#submitGuess');
const guessField = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const resetButton = document.querySelector('#resetButton');

// Event Listeners para los botones de dificultad
document.querySelector('#easyBtn').addEventListener('click', () => startGame(100));
document.querySelector('#hardBtn').addEventListener('click', () => startGame(1000));


function startGame(max) {
    // Configura e inicia el juego con el rango máximo elegido
    maxNumber = max;
    randomNumber = Math.floor(Math.random() * maxNumber) + 1;
    attempts = 1;
    playGame = true;

    // Preparamos la UI del juego
    difficultySelection.style.display = 'none';
    gameArea.style.display = 'block';
    resetButton.style.display = 'none';
    
    gameInstruction.textContent = `He pensado en un número entre 1 y ${maxNumber}. Tienes 10 intentos.`;
    guessSlot.textContent = '';
    remaining.textContent = '10';
    lowOrHi.textContent = '';
    
    guessField.disabled = false;
    submitButton.disabled = false;
    guessField.value = '';
    guessField.focus();
}

// Event Listener para el botón de enviar intento
submitButton.addEventListener('click', function(e) {
    e.preventDefault();
    if (playGame) {
        const guess = parseInt(guessField.value);
        validateGuess(guess);
    }
});

function validateGuess(guess) {
    // Validamos si la entrada es un número válido DENTRO DEL RANGO ELEGIDO
    if (isNaN(guess)) {
        displayMessage('Eso no es un número. Por favor, introduce un número válido.', 'red');
        return;
    }
    if (guess < 1) {
        displayMessage('El número debe ser como mínimo 1.', 'red');
        return;
    }
    if (guess > maxNumber) {
        displayMessage(`El número no puede ser mayor que ${maxNumber}.`, 'red');
        return;
    }
    
    // Si la validación es correcta, procedemos a comprobar el número
    checkGuess(guess);
}

function checkGuess(guess) {
    // Registramos el intento
    guessSlot.textContent += guess + ' ';
    
    // Comprobamos si el número es correcto
    if (guess === randomNumber) {
        displayMessage(`¡Felicidades! Adivinaste el número.`, 'green');
        endGame();
    } else if (attempts === 10) {
        displayMessage(`¡Juego terminado! El número era ${randomNumber}.`, 'red');
        endGame();
    } else {
        const message = guess < randomNumber ? 'El número es MÁS ALTO.' : 'El número es MÁS BAJO.';
        displayMessage(message, 'orange');
    }
    
    // Actualizamos contadores y campo de texto
    attempts++;
    remaining.textContent = 11 - attempts;
    guessField.value = '';
    guessField.focus();
}

function displayMessage(message, color) {
    lowOrHi.innerHTML = `<span style="color: ${color};">${message}</span>`;
}

function endGame() {
    playGame = false;
    guessField.disabled = true;
    submitButton.disabled = true;
    resetButton.style.display = 'block'; // Mostramos el botón de reiniciar
}

// El botón de reseteo ahora vuelve a la pantalla de selección de dificultad
resetButton.addEventListener('click', function() {
    gameArea.style.display = 'none';
    difficultySelection.style.display = 'block';
});
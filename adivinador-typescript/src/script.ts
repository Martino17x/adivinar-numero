class Game {
    private maxNumber: number;
    private randomNumber: number;
    private attempts: number;
    private playGame: boolean;

    // Elementos del DOM
    private difficultySelection: HTMLElement;
    private gameArea: HTMLElement;
    private gameInstruction: HTMLParagraphElement;
    private submitButton: HTMLInputElement;
    private guessField: HTMLInputElement;
    private guessSlot: HTMLSpanElement;
    private remaining: HTMLSpanElement;
    private lowOrHi: HTMLParagraphElement;
    private resetButton: HTMLButtonElement;

    constructor() {
        // El juego no se inicia hasta que se elige la dificultad
        this.playGame = false;
        this.maxNumber = 0;
        this.randomNumber = 0;
        this.attempts = 0;

        // Seleccionar y verificar todos los elementos del DOM
        this.difficultySelection = this.getElement('#difficultySelection');
        this.gameArea = this.getElement('#gameArea');
        this.gameInstruction = this.getElement('#gameInstruction');
        this.submitButton = this.getElement('#submitGuess');
        this.guessField = this.getElement('#guessField');
        this.guessSlot = this.getElement('.guesses');
        this.remaining = this.getElement('.lastResult');
        this.lowOrHi = this.getElement('.lowOrHi');
        this.resetButton = this.getElement('#resetButton');

        // Añadir listeners
        this.addEventListeners();
    }

    // Método genérico para obtener elementos del DOM y asegurar que no son nulos
    private getElement<T extends HTMLElement>(selector: string): T {
        const element = document.querySelector<T>(selector);
        if (element === null) {
            throw new Error(`No se pudo encontrar el elemento con el selector: ${selector}`);
        }
        return element;
    }

    private addEventListeners(): void {
        this.getElement<HTMLButtonElement>('#easyBtn').addEventListener('click', () => this.startGame(100));
        this.getElement<HTMLButtonElement>('#hardBtn').addEventListener('click', () => this.startGame(1000));
        this.submitButton.addEventListener('click', (e: Event) => {
            e.preventDefault();
            if (this.playGame) {
                this.validateGuess();
            }
        });
        this.resetButton.addEventListener('click', () => this.resetGame());
    }

    private startGame(max: number): void {
        this.maxNumber = max;
        this.randomNumber = Math.floor(Math.random() * this.maxNumber) + 1;
        this.attempts = 1;
        this.playGame = true;

        this.difficultySelection.style.display = 'none';
        this.gameArea.style.display = 'block';
        this.resetButton.style.display = 'none';

        this.gameInstruction.textContent = `He pensado en un número entre 1 y ${this.maxNumber}. Tienes 10 intentos.`;
        this.guessSlot.textContent = '';
        this.remaining.textContent = '10';
        this.lowOrHi.textContent = '';

        this.guessField.disabled = false;
        this.submitButton.disabled = false;
        this.guessField.value = '';
        this.guessField.focus();
    }

    private validateGuess(): void {
        const guess = parseInt(this.guessField.value);

        if (isNaN(guess)) {
            this.displayMessage('Eso no es un número. Por favor, introduce un número válido.', 'red');
            return;
        }
        if (guess < 1) {
            this.displayMessage('El número debe ser como mínimo 1.', 'red');
            return;
        }
        if (guess > this.maxNumber) {
            this.displayMessage(`El número no puede ser mayor que ${this.maxNumber}.`, 'red');
            return;
        }

        this.checkGuess(guess);
    }

    private checkGuess(guess: number): void {
        this.guessSlot.textContent += guess + ' ';

        if (guess === this.randomNumber) {
            this.displayMessage(`¡Felicidades! Adivinaste el número.`, 'green');
            this.endGame();
        } else if (this.attempts === 10) {
            this.displayMessage(`¡Juego terminado! El número era ${this.randomNumber}.`, 'red');
            this.endGame();
        } else {
            const message = guess < this.randomNumber ? 'El número es MÁS ALTO.' : 'El número es MÁS BAJO.';
            this.displayMessage(message, 'orange');
        }

        this.attempts++;
        this.remaining.textContent = (11 - this.attempts).toString();
        this.guessField.value = '';
        this.guessField.focus();
    }

    private displayMessage(message: string, color: string): void {
        this.lowOrHi.innerHTML = `<span style="color: ${color};">${message}</span>`;
    }

    private endGame(): void {
        this.playGame = false;
        this.guessField.disabled = true;
        this.submitButton.disabled = true;
        this.resetButton.style.display = 'block';
    }

    private resetGame(): void {
        this.gameArea.style.display = 'none';
        this.difficultySelection.style.display = 'block';
    }
}

// Iniciar el juego cuando el DOM esté cargado
window.addEventListener('DOMContentLoaded', () => {
    new Game();
});

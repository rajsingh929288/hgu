 class TicTacToe {
            constructor() {
                this.board = Array(9).fill('');
                this.currentPlayer = 'X';
                this.gameActive = true;
                this.scores = {
                    X: 0,
                    O: 0,
                    ties: 0
                };
                this.winningConditions = [
                    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
                    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
                    [0, 4, 8], [2, 4, 6] // diagonals
                ];
                this.initializeGame();
            }

            initializeGame() {
                this.updateDisplay();
                this.attachEventListeners();
                this.loadScores();
            }

            attachEventListeners() {
                const cells = document.querySelectorAll('.cell');
                cells.forEach(cell => {
                    cell.addEventListener('click', (e) => this.handleCellClick(e));
                });
            }

            handleCellClick(event) {
                const index = event.target.dataset.index;
                
                if (this.board[index] !== '' || !this.gameActive) {
                    return;
                }

                this.makeMove(index);
                this.checkGameResult();
                this.updateDisplay();
            }

            makeMove(index) {
                this.board[index] = this.currentPlayer;
                const cell = document.querySelector(`[data-index="${index}"]`);
                cell.textContent = this.currentPlayer;
                cell.classList.add(this.currentPlayer.toLowerCase());
                cell.disabled = true;
            }

            checkGameResult() {
                let roundWon = false;
                let winningLine = [];

                for (let condition of this.winningConditions) {
                    const [a, b, c] = condition;
                    if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                        roundWon = true;
                        winningLine = condition;
                        break;
                    }
                }

                if (roundWon) {
                    this.endGame(`Player ${this.currentPlayer} wins! 🎉`, this.currentPlayer);
                    this.highlightWinningCells(winningLine);
                    this.scores[this.currentPlayer]++;
                    this.saveScores();
                    return;
                }

                if (!this.board.includes('')) {
                    this.endGame("It's a tie! 🤝", 'tie');
                    this.scores.ties++;
                    this.saveScores();
                    return;
                }

                this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            }

            highlightWinningCells(winningLine) {
                winningLine.forEach(index => {
                    document.querySelector(`[data-index="${index}"]`).classList.add('winning');
                });
            }

            endGame(message, result) {
                this.gameActive = false;
                const statusElement = document.getElementById('game-status');
                statusElement.textContent = message;
                statusElement.className = result === 'tie' ? 'game-status tie' : 'game-status winner';
                
                // Disable all cells
                document.querySelectorAll('.cell').forEach(cell => {
                    cell.disabled = true;
                });
            }

            updateDisplay() {
                document.getElementById('current-player').textContent = this.currentPlayer;
                document.getElementById('score-x').textContent = this.scores.X;
                document.getElementById('score-o').textContent = this.scores.O;
                document.getElementById('score-ties').textContent = this.scores.ties;
                
                if (this.gameActive) {
                    document.getElementById('game-status').textContent = 'Make your move!';
                    document.getElementById('game-status').className = 'game-status';
                }
            }

            resetGame() {
                this.board = Array(9).fill('');
                this.currentPlayer = 'X';
                this.gameActive = true;
                
                const cells = document.querySelectorAll('.cell');
                cells.forEach(cell => {
                    cell.textContent = '';
                    cell.disabled = false;
                    cell.className = 'cell';
                });
                
                this.updateDisplay();
            }

            resetScores() {
                this.scores = { X: 0, O: 0, ties: 0 };
                this.updateDisplay();
                this.saveScores();
            }

            saveScores() {
                // In a real application, you might save to localStorage
                // localStorage.setItem('ticTacToeScores', JSON.stringify(this.scores));
            }

            loadScores() {
                // In a real application, you might load from localStorage
                // const saved = localStorage.getItem('ticTacToeScores');
                // if (saved) {
                //     this.scores = JSON.parse(saved);
                // }
            }
        }

        // Initialize the game
        const game = new TicTacToe();

        // Global functions for buttons
        function resetGame() {
            game.resetGame();
        }

        function resetScores() {
            game.resetScores();
        }
    
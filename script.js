const p1Display = document.querySelector('#p1Display');
const p2Display = document.querySelector('#p2Display');
const p1Button = document.querySelector('#p1Button');
const p2Button = document.querySelector('#p2Button');
const resetButton = document.querySelector('#reset');
const winningScoreSelect = document.querySelector('#playto')
const winnerMessage = document.querySelector('#winnerMessage')
let p1Score = 0;
let p2Score = 0;
let winningScore = 3;
let isGameOver = false;

winningScoreSelect.addEventListener('change', function() {
    winningScore = parseInt(this.value);
    reset();
});

p1Button.addEventListener('click', function () {
    if (!isGameOver) { 
        p1Score++; 
        p1Display.textContent = p1Score;
        
        if (p1Score === winningScore ) { 
            isGameOver = true;
            p1Display.style.color = 'green'
            p2Display.style.color = 'red'
            p1Button.disabled = true; 
            p2Button.disabled = true; 
            winnerMessage.textContent = '🏆 Player 1 WINS! 🏆';
        }
    }
});

p2Button.addEventListener('click', function () { 
    if (!isGameOver) { 
        p2Score++;
        p2Display.textContent = p2Score ; 

        if (p2Score === winningScore) { 
            isGameOver =true;
            p1Display.style.color = 'red'
            p2Display.style.color = 'green'
            p1Button.disabled = true; 
            p2Button.disabled = true; 
            winnerMessage.textContent = '🏆 Player 2 WINS! 🏆';
            
        }
    }
})

resetButton.addEventListener('click', reset);


function reset() { 
    isGameOver = false;
    p1Score = 0;
    p2Score = 0;
    p1Display.textContent = 0; 
    p2Display.textContent = 0;
    p1Display.style.color = "black";
    p2Display.style.color = "black";
    p2Button.disabled = false;
    p1Button.disabled = false;
    winnerMessage.textContent = '🏆 Which Player WINS! 🏆';
}
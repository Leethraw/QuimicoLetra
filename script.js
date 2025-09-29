// Dados dos elementos químicos (31 elementos principais)
const chemicalElements = [
  { name: "HIDROGENIO", symbol: "H", atomicNumber: 1, atomicMass: 1.008, category: "Não Metal", hint: "O elemento mais leve e abundante no universo", usage: "Combustível para foguetes, produção de amônia", location: "Grupo 1, Período 1" },
  { name: "HELIO", symbol: "He", atomicNumber: 2, atomicMass: 4.003, category: "Gás Nobre", hint: "Segundo elemento mais abundante no universo", usage: "Balões, refrigeração criogênica", location: "Grupo 18, Período 1" },
  { name: "LITIO", symbol: "Li", atomicNumber: 3, atomicMass: 6.94, category: "Metal Alcalino", hint: "Metal mais leve que existe", usage: "Baterias de celulares e carros elétricos", location: "Grupo 1, Período 2" },
  { name: "BERILIO", symbol: "Be", atomicNumber: 4, atomicMass: 9.012, category: "Metal Alcalino Terroso", hint: "Metal leve usado em ligas aeroespaciais", usage: "Componentes aeroespaciais e nucleares", location: "Grupo 2, Período 2" },
  { name: "BORO", symbol: "B", atomicNumber: 5, atomicMass: 10.81, category: "Semimetal", hint: "Usado em vidros resistentes ao calor", usage: "Vidro borossilicato, fibra de vidro", location: "Grupo 13, Período 2" },
  { name: "CARBONO", symbol: "C", atomicNumber: 6, atomicMass: 12.01, category: "Não Metal", hint: "Base de toda vida na Terra", usage: "Diamantes, grafite, compostos orgânicos", location: "Grupo 14, Período 2" },
  { name: "NITROGENIO", symbol: "N", atomicNumber: 7, atomicMass: 14.01, category: "Não Metal", hint: "Compõe 78% da atmosfera terrestre", usage: "Fertilizantes, explosivos, refrigeração", location: "Grupo 15, Período 2" },
  { name: "OXIGENIO", symbol: "O", atomicNumber: 8, atomicMass: 15.99, category: "Não Metal", hint: "Essencial para respiração dos seres vivos", usage: "Respiração, combustão, medicina", location: "Grupo 16, Período 2" },
  { name: "FLUOR", symbol: "F", atomicNumber: 9, atomicMass: 19.00, category: "Halogênio", hint: "Elemento mais eletronegativo da tabela", usage: "Pasta de dente, teflon, refrigeração", location: "Grupo 17, Período 2" },
  { name: "NEONIO", symbol: "Ne", atomicNumber: 10, atomicMass: 20.18, category: "Gás Nobre", hint: "Usado em placas luminosas coloridas", usage: "Letreiros luminosos, lasers", location: "Grupo 18, Período 2" },
  { name: "SODIO", symbol: "Na", atomicNumber: 11, atomicMass: 22.99, category: "Metal Alcalino", hint: "Principal componente do sal de cozinha", usage: "Sal de mesa, sabão, lâmpadas", location: "Grupo 1, Período 3" },
  { name: "MAGNESIO", symbol: "Mg", atomicNumber: 12, atomicMass: 24.31, category: "Metal Alcalino Terroso", hint: "Metal leve usado em ligas automotivas", usage: "Ligas leves, fogos de artifício, medicina", location: "Grupo 2, Período 3" },
  { name: "ALUMINIO", symbol: "Al", atomicNumber: 13, atomicMass: 26.98, category: "Metal", hint: "Metal leve muito usado em latas e aviões", usage: "Latas, aviões, construção civil", location: "Grupo 13, Período 3" },
  { name: "SILICIO", symbol: "Si", atomicNumber: 14, atomicMass: 28.09, category: "Semimetal", hint: "Base dos chips de computador", usage: "Microprocessadores, vidro, cimento", location: "Grupo 14, Período 3" },
  { name: "FOSFORO", symbol: "P", atomicNumber: 15, atomicMass: 30.97, category: "Não Metal", hint: "Essencial para ossos e dentes", usage: "Fertilizantes, fósforos, DNA", location: "Grupo 15, Período 3" },
  { name: "ENXOFRE", symbol: "S", atomicNumber: 16, atomicMass: 32.07, category: "Não Metal", hint: "Tem cheiro característico de ovo podre", usage: "Vulcanização da borracha, ácido sulfúrico", location: "Grupo 16, Período 3" },
  { name: "CLORO", symbol: "Cl", atomicNumber: 17, atomicMass: 35.45, category: "Halogênio", hint: "Usado para desinfetar piscinas", usage: "Desinfetante, PVC, sal de cozinha", location: "Grupo 17, Período 3" },
  { name: "ARGONIO", symbol: "Ar", atomicNumber: 18, atomicMass: 39.95, category: "Gás Nobre", hint: "Gás inerte usado em soldagem", usage: "Soldagem, lâmpadas incandescentes", location: "Grupo 18, Período 3" },
  { name: "POTASSIO", symbol: "K", atomicNumber: 19, atomicMass: 39.10, category: "Metal Alcalino", hint: "Essencial para o funcionamento dos músculos", usage: "Fertilizantes, sabão, medicina", location: "Grupo 1, Período 4" },
  { name: "CALCIO", symbol: "Ca", atomicNumber: 20, atomicMass: 40.08, category: "Metal Alcalino Terroso", hint: "Principal componente dos ossos e dentes", usage: "Cimento, gesso, suplementos", location: "Grupo 2, Período 4" },
  { name: "FERRO", symbol: "Fe", atomicNumber: 26, atomicMass: 55.85, category: "Metal de Transição", hint: "Metal mais usado na construção civil", usage: "Aço, construção, transportes", location: "Grupo 8, Período 4" },
  { name: "COBRE", symbol: "Cu", atomicNumber: 29, atomicMass: 63.55, category: "Metal de Transição", hint: "Excelente condutor de eletricidade", usage: "Fios elétricos, moedas, encanamentos", location: "Grupo 11, Período 4" },
  { name: "ZINCO", symbol: "Zn", atomicNumber: 30, atomicMass: 65.38, category: "Metal de Transição", hint: "Usado para galvanizar o ferro", usage: "Galvanização, pilhas, suplementos", location: "Grupo 12, Período 4" },
  { name: "PRATA", symbol: "Ag", atomicNumber: 47, atomicMass: 107.87, category: "Metal de Transição", hint: "Metal precioso usado em joias", usage: "Joias, moedas, fotografia", location: "Grupo 11, Período 5" },
  { name: "IODO", symbol: "I", atomicNumber: 53, atomicMass: 126.90, category: "Halogênio", hint: "Essencial para o funcionamento da tireoide", usage: "Medicina, desinfetante, sal iodado", location: "Grupo 17, Período 5" },
  { name: "OURO", symbol: "Au", atomicNumber: 79, atomicMass: 196.97, category: "Metal de Transição", hint: "Metal precioso mais valorizado", usage: "Joias, eletrônicos, investimento", location: "Grupo 11, Período 6" },
  { name: "MERCURIO", symbol: "Hg", atomicNumber: 80, atomicMass: 200.59, category: "Metal de Transição", hint: "Único metal líquido à temperatura ambiente", usage: "Termômetros antigos, lâmpadas", location: "Grupo 12, Período 6" },
  { name: "CHUMBO", symbol: "Pb", atomicNumber: 82, atomicMass: 207.2, category: "Metal", hint: "Metal pesado usado em soldagem antiga", usage: "Baterias, proteção contra radiação", location: "Grupo 14, Período 6" },
  { name: "RADIO", symbol: "Ra", atomicNumber: 88, atomicMass: 226, category: "Metal Alcalino Terroso", hint: "Elemento radioativo descoberto por Marie Curie", usage: "Pesquisa médica, tratamentos de câncer", location: "Grupo 2, Período 7" },
  { name: "RADON", symbol: "Rn", atomicNumber: 86, atomicMass: 222, category: "Gás Nobre", hint: "Gás radioativo encontrado naturalmente", usage: "Pesquisa científica, traçadores", location: "Grupo 18, Período 6" },
  { name: "URANIO", symbol: "U", atomicNumber: 92, atomicMass: 238.03, category: "Actinídeo", hint: "Usado como combustível nuclear", usage: "Energia nuclear, armas nucleares", location: "Actinídeos, Período 7" }
];

let gameState = { mode: 'normal', type: 'daily', target: null, currentGuess: '', guesses: [], maxGuesses: 6, gameStatus: 'playing' };

function getTodaysElement() {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  return chemicalElements[dayOfYear % chemicalElements.length];
}

function getRandomElement() { return chemicalElements[Math.floor(Math.random() * chemicalElements.length)]; }

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(screenId).classList.remove('hidden');
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3000);
}

function startGame(mode, type) {
  gameState = { mode, type, target: type === 'daily' ? getTodaysElement() : getRandomElement(), currentGuess: '', guesses: [], maxGuesses: 6, gameStatus: 'playing' };
  document.getElementById('mode-badge').textContent = mode === 'normal' ? '🎯 Normal' : '💀 Hardcore';
  document.getElementById('type-badge').textContent = type === 'daily' ? '📅 Diário' : '🎲 Ilimitado';
  document.getElementById('hint-text').textContent = gameState.target.hint;
  renderGameBoard();
  renderKeyboard();
  showScreen('game-screen');
  document.getElementById('game-result').classList.add('hidden');
}

function renderGameBoard() {
  const board = document.getElementById('game-board');
  board.innerHTML = '';
  const maxLength = Math.max(gameState.target.name.length, 15);
  gameState.guesses.forEach(g => board.appendChild(createRow(g, maxLength, false)));
  if (gameState.gameStatus === 'playing') {
    board.appendChild(createRow(gameState.currentGuess, maxLength, true));
    for (let i = 0; i < gameState.maxGuesses - gameState.guesses.length - 1; i++) board.appendChild(createRow('', maxLength, false));
  }
}

function createRow(word, maxLength, isCurrent) {
  const row = document.createElement('div');
  row.className = 'game-row';
  word.padEnd(maxLength, ' ').split('').slice(0, maxLength).forEach((letter, index) => {
    const cell = document.createElement('div');
    cell.className = 'game-cell';
    if (letter !== ' ') {
      cell.textContent = letter;
      if (!isCurrent) cell.classList.add(`cell-${getLetterStatus(letter, index)}`);
      else cell.classList.add('cell-current');
    }
    row.appendChild(cell);
  });
  return row;
}

function getLetterStatus(letter, position) {
  const targetUpper = gameState.target.name.toUpperCase();
  const letterUpper = letter.toUpperCase();
  if (targetUpper[position] === letterUpper) return 'correct';
  if (gameState.mode === 'normal' && targetUpper.includes(letterUpper)) return 'partial';
  return 'absent';
}

function renderKeyboard() {
  const keyboard = document.getElementById('keyboard');
  keyboard.innerHTML = '';
  [['Q','W','E','R','T','Y','U','I','O','P'],['A','S','D','F','G','H','J','K','L'],['ENTER','Z','X','C','V','B','N','M','BACKSPACE']].forEach(rowKeys => {
    const row = document.createElement('div');
    row.className = 'keyboard-row';
    rowKeys.forEach(key => {
      const button = document.createElement('button');
      button.className = 'key';
      button.textContent = key === 'BACKSPACE' ? '⌫' : key;
      const status = getKeyStatus(key);
      if (status !== 'default') button.classList.add(`key-${status}`);
      if (key === 'ENTER' || key === 'BACKSPACE') button.classList.add('key-special');
      button.onclick = () => handleKeyPress(key);
      row.appendChild(button);
    });
    keyboard.appendChild(row);
  });
}

function getKeyStatus(key) {
  if (key === 'ENTER' || key === 'BACKSPACE') return 'default';
  let status = 'default';
  const targetUpper = gameState.target.name.toUpperCase();
  for (const guess of gameState.guesses) {
    for (let i = 0; i < guess.length; i++) {
      if (guess[i].toUpperCase() === key) {
        if (targetUpper[i] === key) return 'correct';
        else if (gameState.mode === 'normal' && targetUpper.includes(key)) status = 'partial';
        else status = 'absent';
      }
    }
  }
  return status;
}

function handleKeyPress(key) {
  if (gameState.gameStatus !== 'playing') return;
  if (key === 'BACKSPACE') { gameState.currentGuess = gameState.currentGuess.slice(0, -1); renderGameBoard(); }
  else if (key === 'ENTER') {
    if (gameState.currentGuess.length < 3) { showToast('Palavra muito curta!', 'error'); return; }
    gameState.guesses.push(gameState.currentGuess);
    if (gameState.currentGuess.toUpperCase() === gameState.target.name) {
      gameState.gameStatus = 'won';
      showToast('Parabéns! Você acertou! 🎉', 'success');
      setTimeout(() => showResult(true), 500);
    } else if (gameState.guesses.length >= gameState.maxGuesses) {
      gameState.gameStatus = 'lost';
      showToast(`Game Over! A resposta era ${gameState.target.name}`, 'error');
      setTimeout(() => showResult(false), 500);
    }
    gameState.currentGuess = '';
    renderGameBoard();
    renderKeyboard();
  } else if (gameState.currentGuess.length < gameState.target.name.length) {
    gameState.currentGuess += key;
    renderGameBoard();
  }
}

function showResult(won) {
  document.getElementById('result-title').textContent = won ? '🎉 Parabéns!' : '😢 Que pena!';
  document.getElementById('result-message').textContent = won ? `Você acertou em ${gameState.guesses.length} tentativa${gameState.guesses.length > 1 ? 's' : ''}!` : `A resposta era: ${gameState.target.name}`;
  document.getElementById('element-info').innerHTML = `<h3>${gameState.target.name}</h3><p><strong>Símbolo:</strong> ${gameState.target.symbol}</p><p><strong>Número Atômico:</strong> ${gameState.target.atomicNumber}</p><p><strong>Massa Atômica:</strong> ${gameState.target.atomicMass}</p><p><strong>Categoria:</strong> ${gameState.target.category}</p><p><strong>Localização:</strong> ${gameState.target.location}</p><p><strong>Principais Usos:</strong> ${gameState.target.usage}</p>`;
  document.getElementById('game-result').classList.remove('hidden');
}

function playAgain() { gameState.type === 'daily' ? backToMenu() : startGame(gameState.mode, gameState.type); }
function backToMenu() { showScreen('menu-screen'); }

document.addEventListener('keydown', (e) => {
  if (gameState.gameStatus !== 'playing') return;
  const key = e.key.toUpperCase();
  if (key === 'BACKSPACE' || key === 'ENTER') handleKeyPress(key);
  else if (/^[A-Z]$/.test(key)) handleKeyPress(key);
});

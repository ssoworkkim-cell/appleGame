// 게임 변수
let score = 0;
let selectedApples = [];
const GRID_SIZE = 8;
let apples = [];

// DOM 요소
const gameBoard = document.getElementById('gameBoard');
const scoreElement = document.getElementById('score');
const selectedCountElement = document.getElementById('selectedCount');

// 랜덤 숫자 생성 (1~9)
function getRandomNumber() {
    return Math.floor(Math.random() * 9) + 1;
}

// 게임 보드 초기화
function initGame() {
    gameBoard.innerHTML = '';
    selectedApples = [];
    score = 0;
    scoreElement.textContent = score;
    selectedCountElement.textContent = selectedApples.length;
    apples = [];
    
    // 8x8 그리드 생성
    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
        const apple = {
            id: i,
            number: getRandomNumber(),
            element: null
        };
        apples.push(apple);
        
        const cell = document.createElement('div');
        cell.className = 'apple-cell';
        cell.dataset.id = i;
        
        const numberSpan = document.createElement('span');
        numberSpan.className = 'number';
        numberSpan.textContent = apple.number;
        
        cell.appendChild(numberSpan);
        gameBoard.appendChild(cell);
        
        apple.element = cell;
        
        // 클릭 이벤트 추가
        cell.addEventListener('click', () => handleAppleClick(i));
    }
}

// 사과 클릭 처리
function handleAppleClick(appleId) {
    const apple = apples[appleId];
    const cell = apple.element;
    
    // 이미 선택된 사과이거나 비활성화된 경우 무시
    if (cell.classList.contains('selected') || cell.classList.contains('disabled')) {
        return;
    }
    
    // 이미 2개가 선택된 경우, 첫 번째 선택 해제
    if (selectedApples.length >= 2) {
        const firstSelected = apples[selectedApples[0]];
        firstSelected.element.classList.remove('selected');
        selectedApples.shift();
    }
    
    // 사과 선택
    cell.classList.add('selected');
    selectedApples.push(appleId);
    selectedCountElement.textContent = selectedApples.length;
    
    // 클릭 효과
    cell.style.transform = 'scale(0.85)';
    setTimeout(() => {
        cell.style.transform = '';
    }, 150);
    
    // 2개가 선택되었을 때 매칭 확인
    if (selectedApples.length === 2) {
        setTimeout(() => {
            checkMatch();
        }, 300);
    }
}

// 매칭 확인
function checkMatch() {
    if (selectedApples.length !== 2) return;
    
    const apple1 = apples[selectedApples[0]];
    const apple2 = apples[selectedApples[1]];
    const sum = apple1.number + apple2.number;
    
    if (sum === 9) {
        // 매칭 성공!
        score += 2;
        scoreElement.textContent = score;
        
        // 성공 애니메이션
        apple1.element.classList.add('matched');
        apple2.element.classList.add('matched');
        
        // 사과 제거 및 새 사과 생성
        setTimeout(() => {
            apple1.number = getRandomNumber();
            apple2.number = getRandomNumber();
            
            apple1.element.querySelector('.number').textContent = apple1.number;
            apple2.element.querySelector('.number').textContent = apple2.number;
            
            apple1.element.classList.remove('selected', 'matched');
            apple2.element.classList.remove('selected', 'matched');
            
            selectedApples = [];
            selectedCountElement.textContent = selectedApples.length;
        }, 600);
    } else {
        // 매칭 실패 - 선택 해제
        apple1.element.classList.remove('selected');
        apple2.element.classList.remove('selected');
        selectedApples = [];
        selectedCountElement.textContent = selectedApples.length;
        
        // 실패 효과 (약간의 흔들림)
        apple1.element.style.animation = 'shake 0.3s ease';
        apple2.element.style.animation = 'shake 0.3s ease';
        setTimeout(() => {
            apple1.element.style.animation = '';
            apple2.element.style.animation = '';
        }, 300);
    }
}

// 흔들림 애니메이션 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// 게임 시작
initGame();

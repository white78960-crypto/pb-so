
const generateBtn = document.getElementById('generate-btn');
const lottoNumbersDisplay = document.getElementById('lotto-numbers-display');
const historyList = document.getElementById('history-list');

// Function to get the color based on the number range
const getColorForNumber = (number) => {
    if (number <= 10) return '#fbc400'; // Yellow
    if (number <= 20) return '#69c8f2'; // Blue
    if (number <= 30) return '#ff7272'; // Red
    if (number <= 40) return '#aaa'; // Gray
    return '#b0d840'; // Green
};

// Function to generate and display lotto numbers
const generateLottoNumbers = () => {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

    displayNumbers(sortedNumbers);
    addToHistory(sortedNumbers);
};

// Function to display the numbers
const displayNumbers = (numbers) => {
    lottoNumbersDisplay.innerHTML = ''; // Clear previous numbers
    numbers.forEach(number => {
        const numberDiv = document.createElement('div');
        numberDiv.classList.add('lotto-number');
        numberDiv.textContent = number;
        numberDiv.style.backgroundColor = getColorForNumber(number);
        lottoNumbersDisplay.appendChild(numberDiv);
    });
};

// Function to add the generated numbers to the history
const addToHistory = (numbers) => {
    const newHistoryItem = document.createElement('li');
    newHistoryItem.textContent = numbers.join(', ');
    historyList.prepend(newHistoryItem); // Add to the top of the list
};

// Event listener for the button click
generateBtn.addEventListener('click', generateLottoNumbers);

// Generate initial set of numbers on page load
generateLottoNumbers();

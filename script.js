const numberInput = document.getElementById('numberInput');
const calculateBtn = document.getElementById('calculateBtn');
const resultDiv = document.getElementById('result');

function isPrime(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    
    for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

function findPrimeFactors(n) {
    if (n < 2) return [];
    
    const factors = [];
    let num = n;
    
    // Check for factor 2
    while (num % 2 === 0) {
        factors.push(2);
        num = num / 2;
    }
    
    // Check for odd factors
    for (let i = 3; i * i <= num; i += 2) {
        while (num % i === 0) {
            factors.push(i);
            num = num / i;
        }
    }
    
    // If remaining number is prime and greater than 2
    if (num > 2) {
        factors.push(num);
    }
    
    return factors;
}

function displayResult(number, factors) {
    resultDiv.className = 'result show';
    
    if (factors.length === 0) {
        resultDiv.className = 'result show error';
        resultDiv.innerHTML = '<div class="result-text">Please enter a number greater than 1</div>';
        return;
    }
    
    resultDiv.className = 'result show success';
    
    let html = `<div class="result-text">Prime factors of ${number}:</div>`;
    html += '<div class="factors">';
    
    factors.forEach(factor => {
        html += `<span>${factor}</span>`;
    });
    
    html += '</div>';
    
    // Show factorization formula
    if (factors.length > 1) {
        const factorString = factors.join(' × ');
        html += `<div class="result-text" style="margin-top: 15px; font-size: 16px;">${number} = ${factorString}</div>`;
    } else {
        html += `<div class="result-text" style="margin-top: 15px; font-size: 16px;">${number} is a prime number!</div>`;
    }
    
    resultDiv.innerHTML = html;
}

calculateBtn.addEventListener('click', () => {
    const number = parseInt(numberInput.value);
    
    if (isNaN(number) || number < 2) {
        resultDiv.className = 'result show error';
        resultDiv.innerHTML = '<div class="result-text">Please enter a valid number greater than 1</div>';
        return;
    }
    
    const factors = findPrimeFactors(number);
    displayResult(number, factors);
});

numberInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        calculateBtn.click();
    }
});

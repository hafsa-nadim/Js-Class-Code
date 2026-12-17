function tossCoin(){
    let result = document.getElementById('result');
    let tossResult = Math.random() < 0.5 ? 'Head' : 'Tails';
    result.textContent = 'Result: ' + tossResult;
}
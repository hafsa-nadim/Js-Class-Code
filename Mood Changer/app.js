function happy(){
 let quotes = ['“If you want to be happy, be.”' , '“The mere sense of living is happiness enough.”' , '“Time you enjoy wasting is not wasted time.”' , '“Happiness is a place between too little and too much.”' , '“Stop hoping for happiness tomorrow. Happiness is being engaged in the process.”' , '“Happiness is a form of courage.”' , '“No medicine cures what happiness cannot.”' , '“True happiness is born of letting go of what is unnecessary.”'];

window.location.href = 'quote.html';

let random = Math.floor(Math.random() * quotes.length);

localStorage.setItem('quote', quotes[random]);

}
document.getElementById('randomQuote').innerText = localStorage.getItem('quote');

function excited(){
 let quotes = [];    
}
function sad(){
 let quotes = [];    
}
function angry(){
 let quotes = [];    
}
function sick(){
 let quotes = [];    
}
function annoy(){
 let quotes = [];    
}
function love(){
 let quotes = [];    
}
function cool(){
 let quotes = [];    
}


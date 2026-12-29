let hours = new Date().getHours();
let mins = new Date().getMinutes();

setInterval(()=>{
    document.getElementById('clock').textContent = hours + ":" + mins;
}, 1000);
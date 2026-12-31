let hours = 0;
let minutes = 0;
let seconds = 0;
let inetrval;

function update(){
    seconds++;
    if(seconds === 60){
        seconds = 0;
        minutes++;
    }
    if(minutes === 60){
        minutes = 0;
        hours++;
    }
    document.getElementById("stopWatch").innerText=
  (hours<10?'0':'')+hours+":"+(minutes<10?'0':'')+minutes+":"+(seconds<10?'0':'')+seconds;  
}

function start(){
    inetrval = setInterval(update , 1000);
}

function stopp(){
clearInterval(inetrval);

}

function reset(){
    clearInterval(inetrval);
    hours = 0;
    minutes = 0;
    seconds = 0;

    document.getElementById('stopWatch').textContent = '00:00:00';
}
// function clickme(){
//     document.getElementById('stopWatch').innerHTML = '<b>You just click the button!</b>';
//     document.getElementById('stopWatch').style.color = 'coral';
// }
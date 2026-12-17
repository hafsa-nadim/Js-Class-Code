let colors = ['red' , 'skyblue' , 'purple' , 'pink' , 'hotPink' , 'yellow' , 'orange' , 'gray' , 'green' , 'lightGreen' , 'beige' , 'brown' , 'maroon' , 'peach' , 'teal', 'coral' , 'blue' , 'voilet' , 'cyan' , 'olive' , 'rgb(244, 175, 255)'];

let heading = document.getElementById('heading');
let para = document.getElementById('para');

function changeColor(){
    let random = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[random];
}

function changeText(){
     let random = Math.floor(Math.random() * colors.length);
     heading.style.color= colors[random];
     para.style.color= colors[random];
}
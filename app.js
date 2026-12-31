// alert("Welcome to The New JavaScript Class 💗 \n\n\n I'm Your Trainer Sheikh Hafsa Nadeem");

// Escape sequence = \n use to break line.

// userName = 'hafsa.dev';
// userName = 'javDevCode';

// alert(userName);

// alert(userName + '@gmail.com');

// var fvrtColor ;
// alert(fvrtColor)

//error , undefined , null

// syntax error = code likhnai me koi glti hojai to wo sytax error kahlati h

// refrence error = jab koi variable mojood na ho or ap usko call karvao tb jo error aie usai refrence error kahtai

// type Error = code me functional error jo hota h code related wo type error kahlata h.

// We can create variables using 3
// keywords :-
// let
// var
// const
// Assignment operator =
// it is used to assign values to your
// variables.

// `` = backticks
// @ = at_the_rate
// # = hash , sharp
// $ = dollar
// % = modulus
// ^ = cap
// & = ampersand
// * = steric
// () = parenthesis
// _ = underscore
// - = hyphen
// + = plus , add 
// - = minus , subtract
// = = assignment operator
// ~ = tild
// ; = terminator , semicolon
// : = colon
// '' = single quotes
// "" = double quotes
// <> = angular bracets
// , = comma
// . = dot , fullstop
// / = forward slash
// \ = back slash
// ? = question mark
// {} = curly bracets
// [] = square/box bracets
// | = pipe symbol
// ! = exclamation mark , not operator

// Premetive dataTypes = num , string , symbol , null , undefined , bigInt , boolean 
// non-premetive-datatypes = object , array



// var weight = 47;
// var name = 'Sheikh Hafsa Nadeem';

// console.log('My Weight is' , weight , 'and My Name is' , name);
// console.log('My name is' , name);

// var a = 456;
// var b = 79 + 1;
// var c = '50' + 5;
// var d = '34';

// console.log("a =" , a , "b =" , b , "c =", c , "d =" , d);

// var a = 10 + 3 + 6 + 1;
// console.log(a);

// var firstName = 'Areeba_;
// var lastName = 'tanveer';

// console.log(firstName , lastName);


// alert , console.log . document.writeln , prompt

// var text = "This is our 3rd Js Class & we're practicing Js Key Topics";
// alert(text);
// console.log(text);
// document.write("<font color='aqua' size='20' face='Arial'><b><center>" ,text , "</center></b></font>");

// var num1 = prompt('Enter value of Num 1 ');
// var num2 = prompt('Enter value of Num 2 ');
// var sum = num1 + num2;

// console.log(num1*num2);

// let table = prompt('Enter any table number: ');
// for(let i = 1; i <= 10; i++){
//     document.write("<b> ",table, " X ", i ," = " , table*i, " </b> <br><br>");
// }


// 2 x 1 = 2


// document.write("My Name is " , name);

// var greeting = prompt('What is your name ?' , 'User');
// alert('Hello 🙋🏻‍♀️ Miss/Sir ' + greeting  + " Welcome To Our Website 💗");
// var 23 = 'hafsa'

// var product = prompt("Enter your fvrt makeUp products");
//     product = 'LipGloss';
// console.log(product);

// let allows reintialization but did'nt allow redeclearation
// var allows both
// const did'nt allow anything
// redecleartion means creating a same name variable
// reinitilization means = updating the variable value

// const age = 26;
//  age = 67;
//  console.log(age);
 
// let num1 = 8;
// let num2 = 6;
// num1 = '2';

// console.log((num1/num2).toFixed(4));



// let a = 4;
// let b = 2;

// console.log(a+b);// 6
// console.log(a-b);// 2
// console.log(a*b);// 8
// console.log(a/b);// 2
// console.log(a%b);// 0
// console.log(++a , ++b);// 5 , 3
// console.log(--a , --b);// 3 , 1
// console.log(a**b);// 16

// increment ++ => Pre Increment = ++a  , Post Increment = a++
// decrement -- => Pre Decrement = --b , Post Decrement = b--

// let a = 2;
// let b = 4;
// console.log(a++);
// console.log(b--);
// console.log(--a + --b);
// console.log(a);
// console.log(b);

// let num = 2;
// let newNum = num--;

// console.log(num);
// console.log(newNum);

// let a = 6;
// let b = 8;

// console.log(++a , --b);
// console.log(--a, --b);
// console.log(a**b); //6*6*6*6*6*6
// console.log(a + b);

// if statment

// let age = prompt('Enter Your Correct Age: ');

// if(age>=18){
//     alert("Congratulations 💗, You're Eligible for Voting 🎫");
// }
// else{
//     alert("Sorry! Grow Up a bit More , You're not eligible for this 😉");
// }

// let num = prompt('Enter any number :');

// if(num % 2 === 0){
//     alert('Its an Even Number 🟢');
// }
// else{
//     alert('Its an Odd Number 🔴');
// }

// let name = prompt("Enter Your Name: ");
// let fname = prompt("Enter Your Father Name: ");
// let age = prompt("Enter Your Age: ");
// let idNo = prompt("Enter Your Id No: ");
// let course = prompt("Enter Your Course Name: ");
// let img = prompt('Enter the correct image URL:');

// document.write("<center><font size='20' color='orange' face='Arial'>Prompt User Data :-</font><br><br>");
// document.write("<b>Profile: </b> <br>" , `<img src='${img}' height='100' width='100'/>` , "<br><br>");
// document.write("<b>Name: </b>" , name , "<br><br>");
// document.write("<b>Father Name: </b>" , fname , "<br><br>");
// document.write("<b>Age: </b>" , age , "<br><br>");
// document.write("<b>Id No: </b>" , idNo , "<br><br>");
// document.write("<b>Course: </b>" , course , "<br><br></center>");

// There are 3 numbers of arrgumnet in our sweet alert
//  text , tittle , icon
// if we provide 1 arrgumnet its consider as "text"
// if we provide 2 arrgumnet the first one consider as "title" and 2nd one will be the "text"
// // if we provide 3 arrgumnet the first one consider as "title" and 2nd one will be the "text" nad the third one willbe "icon"

// swal('This is my sweet Alert!');

// swal('Attention Here 🔴' , 'Our Sales are Live Now , UpTo 50% off');

// swal('Are you sure ?' , 'You wanted to delete your all files ?' , 'warning');

// success , warning , error , info

// swal("" , 'This is a text' , 'success');

// swal({
//     text: "Welcome to the digital world" ,
//     title: "Nova App" , 
//     icon: 'success'
// })

// swal({
//     title: 'Are You Sure?',
//     text: 'Once deleted, you will not be able to recover this imaginary file!',
//     icon: 'warning', 
//     buttons: [true , true],
//     dangerMode: true
// })
// .then((code)=>{
//   if(code){
//     swal({
//         text: 'Poof! Your imaginary file has been deleted!' , 
//         icon: 'success'
//     })
//   }
// else{
//     swal('Your imaginary file is safe!')
// }
// });

// swal({
//     title: 'What is your name ?',
//     content: 'input'
// })
// .then((value)=>{
//   swal('Your Name is: ' , value)
// })


// swal.fire('Hello Pakistan');

// swal.fire({
//     title: 'Oopss...',
//     text: 'Something Went Wrong!',
//     icon: 'error', 
//     footer: '<a href="#">Why do I have this issue?</a>'
// });

// swal.fire({
//     imageUrl: 'https://shorturl.at/MSVok',
//     imageHeight: '400' ,
//     imageWidth: '400',
//     imageAlt: 'Dev Theme'
// })

// swal.fire({
//     title: 'Welcome to My Website',
//     text: "A beautiful, responsive, customizable, accessible (WAI-ARIA) replacement for JavaScript's popup boxes",
//      imageUrl: 'image-removebg-preview.png',
//      imageHeight: '100',
//      imageWidth: '100',
//      background: 'rgb(255, 217, 234)',
//      confirmButtonText: 'Sure',
//      confirmButtonColor: 'rgb(255, 114, 178)', 
//      color: 'purple'
// })

// swal.fire({
//     title: 'Custom width, padding, color, background.', 
//     background: "url('https://media.istockphoto.com/id/846462408/vector/wood-texture.jpg?s=612x612&w=0&k=20&c=-51aKtGuc28K3qrsQsT22qZx7HHnBpf1k7YtUhHasAE=')", 
//     color: 'rgb(20, 200, 220)', 
//     confirmButtonText: 'Done',
//     confirmButtonColor: 'rgb(31, 136, 157)', 
//     width:'500',
//     padding: '50', 
//     backdrop:`
//     rgba(122, 189, 222, 0.4)
//     url("./cloud.gif")
//     no-repeat
//     left top
//     -100px
//     `, 
//     draggable: true
// })

// let studsName = ['Erum' , 'Hafsa' , 'Tahira' , 'fatima' , 'uroosa' , 'ayesha' , 'maryam' , 'eshal' , 'aiza' , 'maheen' , 'rameen'];
// console.log(studsName.length);

// console.log('My Fav Stud Name is:',studsName[8]);

// with () => method
// without () = properties

// let arr = ['Rameen' , 23 , 346298 , true , 'rameen67@gmail.com' , null , undefined , ['painting' , 'reading' , 'coding'] , { address:{
//     city: 'karachi' , 
//     area: 'Baloch colony'
// } } ];

// typeof method is used to check the datatype of the value.

// console.log(typeof arr[0]);
// console.log(typeof arr[1]);
// console.log(typeof arr[2]);
// console.log(typeof arr[3]);
// console.log(typeof arr[4]);
// console.log(typeof arr[5]);
// console.log(typeof arr[6]);
// console.log(typeof arr[7]);
// console.log(typeof arr[8]);

// let fvrFood = ['Soup' , 'Fish n Chips' , 'Beef Smash Burger' , 'Corn Dog' , 'Chicken Mandi' , 'Prawn Tampora' , 'Haleem' , 'dumplings' , 'lasagna' , 'pizza' , 'khawsa'];

// delete fvrFood[4];
// delete fvrFood[6];
// delete fvrFood[9];
// console.log(fvrFood);

// fvrFood[11] = 'Chicken Biryani'

// fvrFood[3] = 'Chawmein';
// console.log(fvrFood);



// methods => with () and after the variable => data.push() , data.pop()
// methods => without () but before the variable => delete data , typeof data
// property = without () but after the variable witha . => data.length


// .push() , .pop() , shift() , unshift() , .slice() , .splice()

// let fvrFood = ['Soup' , 'Fish n Chips' , 'Beef Smash Burger' , 'Corn Dog' , 'Chicken Mandi' , 'Prawn Tampora' , 'Haleem' , 'dumplings' , 'lasagna' , 'pizza' , 'khawsa'];

// fvrFood.shift();
// fvrFood.shift();

// fvrFood.unshift('fried Rice' , 'taragon Steak');
// console.log(fvrFood);


// fvrFood.pop();
// fvrFood.pop();
// fvrFood.pop();
// fvrFood.pop();

// fvrFood.push('Chicken Biryani' , 'Alfredo Pasta' , 'Chicken chesse Burger');
// splice remove :-

// let days = ['Monday' , 'Tuesday' , 'Wednesday' , 'Birthday', 'Thursday' , 'Friday' , 'Saturday' , 'Sunday'];

// days.splice(5,3)

// console.log(days);

// splice add :-

// let colors = ['red' , 'pink' , 'black' , 'purple' , 'white' , 'yellow'];

// colors.splice(2,0, 'orange' , 'blue' , 'lilac');
// console.log(colors);

// splice add and delete :-

// let letters = ['H' , 'J' ,7 ,9 ,'F' , 'S' , 'E' , 'M' , 'T'];
// letters.splice(2,2);
// letters.splice(5,0,'A','U','K');
// console.log(letters);

// let fruits = ['apple' , 'mango' , 'avacado' , 'dragon fruit' , 'blueBerry', 'peach' , 'lychee', 'banana', 'waterMelon' , 'grapes','pomigranet'];

// let unCommon = fruits.slice(2,7);
// unCommon.splice(3,1);
// console.log(unCommon);


// for loop, while loop , do While loop
// for Of Loop , For In Loop , For Each Loop

// for(let i = 1; i<=3000; i++){
//     document.write(i,') Sheikh Hafsa Nadeem<br>');
// }

// let text = 'JavaScript 2k26';

// for(let i = 20; i >= 1; i--){
//     console.log(i + ')' + text);    
// }

// for(let i = 1; i<=30; i++){
//     if(i%2==0){
//         console.log(i + ') Even');
//     }
//     else{
//         console.log(i + ') Odd');
//     }
// }

// let names = ['Nadeem' , 'Hafsa' , 'Iqra' , 'Taha' , 'Unaib' , 'Erum' , 'Areeba' , 'Maryam'];
// let idNo = [6789 , 5786 , 6679 , 2233, 7889 , 5699 , 3467 , 7809];

// for(let i = 0; i<names.length; i++){
//     document.write("<b>Student Name: </b>" , names[i] , "<br>" , '<b>Id No: </b>', idNo[i], '<br>');
// }

// let num = +prompt('Enter Any Number You Want: 💗');
// let range = +prompt('Enter the range of the table: ');
// for(let i = 1; i<=range; i++){
//   document.write(num , ' X ' , i , ' = ' , num*i , '<br>')
// }

// 2 X 1 = 2

// let check = prompt('Enter Your City Name: ').toLowerCase();
// let cleanestCity = ['islamabad' , 'lahore' , 'quetta' , 'murree' , 'peshawar' , 'kashmir' , 'hydrabad'];
// let matchFound = false;

// for(let i = 0; i<cleanestCity.length; i++){
//   if(check === cleanestCity[i]){
//     matchFound = true;
//     document.write('Your City is One of the cleanest city ❤️');
//     break;
//   }
// }

// if(!matchFound){
//   document.write('Sorry , Its Not In The List');
// }

// let studId = [87319 , 74373  , 37839 , 89232 , 24783 , 88086 , 66780 , 55798];
// let ranks = ['1<sup>st</sup>' , '2<sup>nd</sup>' , '3<sup>rd</sup>'];
// let studRank = false;
// let checkId = +prompt('Enter Your Correct Id No: ');

// for(let i = 0; i < studId.length; i++){
// if(checkId === studId[i]){
//   studRank = true;
//    if(i<3){
//      document.write('Congratulations You Got ', ranks[i] , '-Position')
//    }
//    else{
//      document.write('Congrats You Pass!');
//    }
//    break;
// }
// }
// if(!studRank){
//   document.write('Better Luck Next Time!');
// }

// let count = 0;

// function increment(){
//  count++;
// document.getElementById('count').textContent = count;
// }

// function decrement(){
//   count--;
//   document.getElementById('count').textContent = count;
// }

// function reset(){
//   count = 0;
//   document.getElementById('count').textContent = count;
// }

// let range = Math.floor(Math.random() * 10) + 1;
// console.log(range);

// There are 2 types of Model In Js.

// 1)DOM(Document Object Model) 
// 2)BOM (Browser Object Model)

// There are 8 types of DOM methods :-

// document.getElementById();
// document.getElementsByClassName();	
// document.getElementsByTagName();
// document.querySelector()
// document.querySelectorAll()
// document.getElementsByName()
// document.closest()
// document.matches()

// console.log(Math.floor(-67.000008)); //-68
// console.log(Math.ceil(8.67)); //9
// console.log(Math.round(78.1003)); //78
// console.log(Math.ceil(38.45).toFixed(4));//39.0000
// console.log(Math.round(-77.89)); //-78
// console.log(Math.ceil(-569.689)); //569

// let score = +prompt('Enter Your rating :-');
// let stars = Math.round(score);
// document.write('<b>Rating: </b>','⭐'.repeat(stars));

// charAt()

// let text = 'JavaScipt is a very vast programming language';
// console.log(text.charAt(8));

// indexOf()

// let para =`A jAv paragraph is a self-contained section of writing—usually one or more sentences—that focuses on jav a single main idea or point, Jav marked visually by indentation or a blank line. As a verb, it means to write in paragraphs or jaV divide text into jav them.`;

// console.log(para.lastIndexOf('jav'));
// console.log(para.indexOf('jaV'));


// let currentMonth = new Date().getMonth();
// let months = ['jan' , 'feb' , 'mar' , 'apr' , 'may' , ' jun' , 'jul' , 'aug' , 'sep' , 'oct' , 'nov' , 'dec'];
// console.log(months[currentMonth]);



// console.log(current.toDateString());
// console.log(current.toLocaleDateString());
// console.log(current.toTimeString());
// console.log(current.toLocaleTimeString());

// console.log(current.getDate());//1-31
// console.log(current.getDay());//0-6
// console.log(current.getFullYear());//no range
// console.log(current.getHours());//0-23
// console.log(current.getMonth());//0-11
// console.log(current.getMinutes());//0-59
// console.log(current.getMilliseconds());//0-999
// console.log(current.getSeconds());//0-59
// console.log(current.getTime());//unpredictable

let current = new Date();
current.setMonth(6);
console.log(current);
// console.log(current.setDate());
// console.log(current.setHours());
// console.log(current.setMilliseconds());
// console.log(current.setMinutes());
// console.log(current.setMonth());
// console.log(current.setSeconds());

let day = prompt('What day is today ?').toLowerCase();

switch(day){

    case 'monday':
        alert('Start of Week!');
    break;

     case 'tuesday':
        alert('Second day of week');
    break;

     case 'wednesday':
        alert('third of Week!');
    break;

    default:
        alert('not a correct day');
        break;

     case 'thursday':
        alert('forth of Week!');
    break;

     case 'friday':
        alert('fifth day of Week!');
    break;

     case 'saturday':
        alert('six day of Week!');
    break;

     case 'sunday':
        alert('seven of Week!');
    break;

    
}

let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];


let hours = document.getElementById('hrs');
let minutes = document.getElementById('mins');
let seconds = document.getElementById('sec'); 
let date = document.getElementById('dat');
let day = document.getElementById('day');
let month = document.getElementById('mon');
let years = document.getElementById('year');
let ampm = document.getElementById('am-pm');

setInterval(()=>{let time = new Date
hours.innerHTML = (time.getHours()<10 ? "0": "") + time.getHours();
minutes.innerHTML =  (time.getMinutes()<10 ? "0" : "") + time.getMinutes();
seconds.innerHTML = (time.getSeconds()<10? "0" : "") + time.getSeconds();
date.innerHTML = time.getDate();
day.innerHTML = days[time.getDay()];
month.innerHTML = months[time.getMonth()];
years.innerHTML = time.getFullYear();
ampm.innerHTML = "AM";
if(time.getHours()>=12){ampm.innerHTML = "PM";}
if(time.getHours()>12){hours.innerHTML = (time.getHours()-12<10 ? "0": "") + (time.getHours()-12);}
}, 1000);



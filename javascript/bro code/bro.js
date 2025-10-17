let fave ="beans"

console.log(typeof fave)
console.log(`you best food is ${ fave} `)

let username

document.getElementById(`submit`).onclick= function(){username= document.getElementById("mysubmit").value;
    document.getElementById(`welcome`).textContent= `hello ${username}!`;
}

const mycheckbox = document.getElementById(`mycheckbox`);
const visabtn = document.getElementById(`visabtn`);
const masterbtn = document.getElementById(`masterbtn`);
const paypalbtn = document.getElementById(`paypalbtn`);
const fnsubmit = document.getElementById(`fnsubmit`);
const subresult = document.getElementById(`subresult`);
const paymentresult  = document.getElementById(`paymentresult`);

fnsubmit.onclick = function(){ 
    if (mycheckbox.checked){
        subresult.textContent=`you are subscribed`
    }
    else{subresult.textContent=`you are NOT subscribed`}
}
    
    
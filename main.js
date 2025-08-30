//  var x = 5;
//  var y = 15;
//  var z = x+y;
// //  console.log(z);
// // alert(z);
// // document.write(z);
// console.log(typeof y);
// var names = ["hamada" , "ali" , "marim" , true , 3.5];
// // console.log(names[2]); طباعه عنصر واحد فقط من array
// console.log(names);
// var person = {
//     firstname : "ahmed",
//     lastName : "hamza",
//     color : "blue",
//     age : 1
// }

// // console.log(person.firstname); طباعه عنصر واحد فقط من object
// console.log(person);
// function ===>
// function getData (){
//     console.log(113);
//     console.log(125);
//     console.log(179);
// }
// getData();// اعملى استدعاء (function)
// getData();
// getData();
// function getData(fname){
//     console.log("my Name is" +fname);
// }
// getData("hamada");
// // getData("Marim");
// var x =prompt(" what is the price for product");
// // var x = true;
// if(x<20){
//     alert("cheap");
// }else if(x==20){
//     alert("cool");
// }else if (x>20){
//     alert("expensive")
// }else{
//     alert("not a number");
// }
function convertDollar(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

//     result.innerHTML = dollar*55;
//     return false;
// 
if(dollar==""){
    result.innerHTML= "Enter Dta";
    return false;
}
else if(isNaN(dollar)){
    result.innerHTML = "Enter Number Not Text";
    return false;
}
else if(dollar<0){
    result.innerHTML = "Enter Postive Number";
    return false;
}
else if (dollar==0){
    result.innerHTML = "Number Rather Than Zero";
    return false;
}else{
    result.innerHTML = dollar *55 + "Egyption Pound";
    return false;
}
}
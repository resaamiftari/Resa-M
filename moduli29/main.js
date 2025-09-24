// var programmingLanguage=[ 'java', 'php', 'python' ];

// console.log [programmingLanguage];
// console.log (programmingLanguage=[1]);

// programmingLanguage.push("Java");
// console.log(programmingLanguage);

// programmingLanguage.pop();
// console.log(programmingLanguage);

// programmingLanguage.unshift("C#");
// console.log(programmingLanguage);

// programmingLanguage.shift();
// console.log(programmingLanguage);

// programmingLanguage.splice(0,2,'Ruby');
// console.log(programmingLanguage);

var x=5;

if(x>2){
    console.log("x value is greater then two");
}else{
    console.log("x value is less then two");
}

var input=document.GetElementById("input_id");
var button=document.GetElementById("button_id");
var text=document.GetElementById("text_id");

button.onclick=function(){
    text.innerHTML=input.value;
}

var input1=document.getElementById("input1_id");
var input2=document.getElementById("input2_id");
var btn2=document.getElementById("btn2_id");
var ans=document.getElementById("answer");

btn2.addEventListener("click",function(){
    ans.innerHTML=parseInt(input1.value)+parseInt(input2.value);
})
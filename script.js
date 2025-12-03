//                              Function and methods
function myFunction(){
    console.log("AJAY KHANAL");
}
myFunction();

//      Function With Parameter

function myFunc(msg){
    console.log(msg);
}
myFunc("Hello, Ajay");


// Sum of 2 number using function 
function sum(a,b){
    console.log(a+b);
}
sum(1,2);



function SUM(a,b){
    s= a+b;
    return s;
}
let value = SUM(2,4);
console.log(value);


//          Arrow Function
const Sum=(a,b)=>{
    console.log(a+b);
}
Sum(10,10);


//          Arrow Function-- return in call/invoke .
const Mul=(a,b)=>{
    return a*b;
}
let m = Mul(10,10);
console.log(m);


//      Function Count Vowels Letter.
function countVowel(str){
    count = 0;
    for(let char of str){
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"||char==="A"||char==="E"||char==="I"||char==="O"||char==="U"){
            console.log(char);
            count++;
        }
    }
    console.log(count);
}
countVowel("AJAY KHANAL");



//      For each loop -- Higher order loop / method is for each loop
let arr = ["Ajay","khanal","Ram"];
arr.forEach( (val)=>{
    console.log(val.toUpperCase());
});


 let array = [2,3,4,5,1];
array.forEach( (num)=>{
    console.log(num*num);
});


// Arrow method
//  Map -- return arry 
let nums =[33,44,22,11];
let n = nums.map( (val)=>{
return val;
});
console.log(n)


//  Filter method
//  Even Number Filter
array = [2,3,4,5,1];
let newArr = array.filter((val)=>{
    return val%2===0;
})
console.log(newArr);



//  Reduce Method
const output = array.reduce((res,curr)=>{
    return res+curr;        // sum of element in array
})
console.log(output)



array = [2,3,4,5,1];
const less = array.reduce((res,curr)=>{
    return res<curr? res:curr;    // print less in the array list
})
console.log(`Lowest value in this array list is ${less}.`);



array = [2,3,4,5,1];
const more = array.reduce((res,curr)=>{
    return res>curr? res:curr;    // print more value in the array list
})
console.log(`Higher value in this array list is ${more}.`);


//      Q.  Display marks > 80      --- filter mathod
let maarks = [90,54,98,23,76,54,89];
let topper = maarks.filter((val)=>{
    return val>80;
});
console.log(topper);



//      Q. Get number input and make array ---reduce method
let Number_A = prompt("Enter a Number :");
let arrays=[];
for(let i = 1; i<=Number_A;i++){
    arrays[i-1]=i;
}
console.log(arrays);
let addition = arrays.reduce((res,curr)=>{
    return res+curr;
})
console.log(addition);


let factorial = arrays.reduce((res,curr)=>{
    return res*curr;
})
console.log(factorial);
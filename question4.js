// see notes for question
var a = 11;
var b =12;
var c;
c = a;
a = b;
b = c;
console.log(a,b);

//2nd method
var a = 12;
var b = 13;
[a,b] = [b,a];
console.log(a,b)

//3rd way
var a = 12;
var b = 13;
a = a+b;
b = a-b;
a = a-b

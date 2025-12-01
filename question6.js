//see question on pdf notes
const obj ={
    name: "shivmani",
    age: 21,
    email:"anshs9333@gmail.com",
};
///constant hai to hume lagega ki hum value change nhi kar skte
//but iske saath aisa nhi hai hum iska value change kar skte hai
//constant se aap value change nhi kar skte update kar skte hai

obj.age = 32;
console.log(obj)
//aur agar hum chahte hai ki value update na ho toh
Object.freeze(obj);
obj.age = 33;
console.log(obj)
//ab nhi  update ho skta hai


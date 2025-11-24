/*
const Person: {name: string; age: number; active?: boolean} = {

    name: 'Goku',
    age: 28,
    active: true
}

const Animal = function(species: unknown) {
    
    if (typeof species === 'string') {

        console.log(`This animal is a ${species}`);
    }
    else if (typeof species === 'number') {
        console.log(`This animal is ${species} years old`);
    }
    else {
    
        console.log('Unknown species');
    }
};


type Direction = 'North' | 'South' | 'East' | 'West';

function move(dir: Direction) {

    switch( dir) {

        case 'North': console.log('Moving North'); break;
        case "South": console.log('Moving South'); break;
        case "East": console.log('Moving East'); break;
        case "West": console.log('Moving West'); break;
    }
}

Animal("Dog"); // This animal is a Dog
Animal(5);     // This animal is 5 years old
Animal(true);  // Unknown species


move("North"); // Moving North
move("East");  // Moving East


interface Car {

    brand: string;
    year: number;
    electric?: boolean
}

const Lamborghini: Car = {
    brand: 'Lamborghini',
    year: 2005,
    electric: false
}

console.log(Lamborghini);


function processInput ( input: unknown) {

    if( typeof input === 'string') {

        console.log(`Input is a string ${input.toUpperCase()}`);
    
    }else if (typeof input === 'number') {
        console.log(`Input is a number ${input.toFixed(2)}`);

    }else if ( typeof input === 'boolean') {

        console.log(`Input is a boolean ${input ? 'True' : 'False'}`)
    }else {
        console.log('Input type is not supported');
    }
}




type fruit = "apple" | "banana" | "orange" | "cocomelon"

const basket: fruit[] = ["apple", "banana", "orange", "cocomelon"]

let choose: fruit = 'apple'
basket.forEach(fruit => {

    if (fruit === choose) {

        console.log(`You have choosen ${fruit} fruit`)
    }
    

    
});
console.log(choose)



interface User {

    name: string
    age: number
    role: "Dentist" | "Ingenieer" | "Arquitect"
}

let choose: string = "Doku"

const users: User[] = [

    { name: "Doku", age: 20, role: "Dentist"},

    { name: "Spider", age: 30, role: "Arquitect"},

    { name: "Superman", age: 80, role: "Ingenieer"}
]

const search = users.find(f => f.name === choose)

if (search) {
    console.log(`THe name is ${choose}, age ${search.age}, role ${search.role}`)
}

const found = users.filter(user => user.age >= 25);

console.log(found)

interface hero{
    name: string,
    age: number
    role: string
    active?: boolean

};

const Person: hero[] = [

    {name: "Bob", age: 20, role: "Arquitect"},
    {name: "Elastigirl", age: 80, role: "Dentist"},
    {name: "GammaJack", age: 28, role: "Arquitect"}

]

function getUserRole(name: string): "Dentist" | "Ingenieer" | "Arquitect" | "Not found" {

    
    const heros = Person.find(n => n.name === name)

    if (!heros) {
        console.log("Not found")
        
    }

    return heros?.role as "Dentist" | "Ingenieer" | "Arquitect";

}
console.log(getUserRole("Bob"));        // "Arquitect"
console.log(getUserRole("Elastigirl")); // "Dentist"
console.log(getUserRole("Nobody"));      // "Not found"


function getUserAge (name: string): number | null {


    const heroAge = Person.find(n => n.name === name)

    if (!heroAge) {
        console.log('Not found')
        return null
        
    }

    return heroAge?.age ?? null
}

console.log(getUserAge("Bob"))
console.log(getUserAge("Elastigirl"))
console.log(getUserAge("Nothing"))


const users = [
  { name: "Ana", age: 20 },
  { name: "Luis", age: 30 },
  { name: "Maria", age: 17 },
  { name: "Pedro", age: 40 }
];


function getAdults(adults: string) {

    
    return users.filter(u => u.age >= 18)
    
}

console.log(getAdults("Maria"))



const products = [
  { name: "Laptop", price: 1000, stock: 5 },
  { name: "Mouse", price: 20, stock: 0 },
  { name: "Keyboard", price: 50, stock: 3 },
  { name: "Monitor", price: 200, stock: 0 }
];

function UpdateStock (Stock: number) {

    const result = products.map( u => {

        if(u.stock <= 0){
            const newstock = Stock

            return {
                ...u,
                stock: newstock,
                isAvailable: newstock >= 0
                
            }
        }
    
        return {
            ...u,
            isAvailable: u.stock > 0
        }
    })

    return result
}

console.log(UpdateStock(20))
*/
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var students = [
    { name: "Ana", grades: [90, 80, 70] },
    { name: "Luis", grades: [50, 60, 40] },
    { name: "Maria", grades: [100, 100, 95] }
];
function evaluateStudents() {
    var result = students.map(function (u) {
        var approved = u.grades;
        var TotalSum = approved.reduce(function (suma, num) { return suma + num; });
        var promedio = TotalSum / 3;
        if (promedio <= 70) {
            return __assign(__assign({}, u), { average: promedio, status: "Failed" });
        }
        else if (promedio >= 70) {
            return __assign(__assign({}, u), { average: promedio, status: "approved" });
        }
    });
    return result;
}
console.log(evaluateStudents());

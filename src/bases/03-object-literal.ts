interface Person {
    firstName: string;
    lastName: string;
    age:number;
    address?: Address;
} 
interface Address {
    postalCode: string;
    city: string;
}


const ironman: Person = {
    firstName: 'Tony',
    lastName: 'Stark',
    age: 12,
    address: {
        postalCode : 'ABC123',
         city:'New York'
    }
};

const spiderman: Person= {
    firstName: "",
    lastName: "",
    age: 0,
    address: undefined
}

// spiderman.firstName = 'Peter';
// spiderman.lastName = 'Parker';
// spiderman.age = 22;

console.log(ironman, spiderman);
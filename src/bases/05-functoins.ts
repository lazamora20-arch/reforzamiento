function greet (name:string):string {
    return`Hola ${name}`;
};

const geet2 = (name: string)=>  `Hola ${name}`;


const message = greet('goku');
const message2 = geet2('vegeta');

console.log(message, message2); 
interface user
{
    uid: '123456',
    username:'lazl'
};

function getUser(){
    return{
        uid: '123456',
        username:'lazl'
    };
};

const getUser2 = () => ({
        uid: '123456',
        username:'lazl'
    });

const user = getUser();
const user2 = getUser2();
console.log(user, user2);
const person = {
    name:'tony',
    age:24,
    key:'ironman'
}

const {} = person;

interface Hero {
    name: string;
    age:number;
    key:string;
    rank?:string;
}

const useContext = ({key, name, age, rank = 'sin rango'}: Hero)=>{
    return{
        keyName: key,
        user: {
            name,
            age,
        },
        rank:rank
    };
};

const {rank, keyName, user} = useContext(person);

console.log(rank, keyName, user.name, user.age);
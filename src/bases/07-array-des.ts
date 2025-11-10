const characterNames = ['Goku', 'Vegeta', 'Trunks'];



const [, , p3] = characterNames;

console.log({p3})


const returnsArrayFn = () =>
{
    return ['ABC', 123] as const;
}

const [l,n]= returnsArrayFn();
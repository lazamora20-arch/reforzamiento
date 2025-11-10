import { heroes, type Hero, Owner } from "../data/heroes.data"

const getHeroByID = (id : number): Hero | undefined => {
    const hero = heroes.find((hero) => {
        return hero.id == id;
    })
    return hero;
};

console.log(getHeroByID(4))

export const getHeroByOwner = (owner : Owner) => {
    
    const hero = heroes.filter((hero) => {
        return hero.owner == owner ;
    })
    return hero;
};





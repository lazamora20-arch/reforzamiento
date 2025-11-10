import './style.css'
//import './bases/01-const-let'
//import './bases/02-template-string'
//import './bases/03-object-literal'
// import './bases/04-arrays'
// import './bases/05-functoins'
// import './bases/06-obj-des'
// import './bases/07-array-des'
// import './bases/08-import-export'
// import './bases/09-primises'Ç
// import './bases/10-fetchapi'
import './bases/11-async-await'




import { getHeroByOwner } from './bases/08-import-export'
import { Owner } from './data/heroes.data'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
  <h1> Hola </h1>
 </div>
`

console.log(getHeroByOwner(Owner.DC))


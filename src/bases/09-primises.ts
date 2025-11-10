const myPromise = new Promise ( (resolve, reject) =>{
    setTimeout(() => {
        reject('Mi fried lose');
    }, 2000);
})


myPromise.then((myMoney) =>{
    console.log(`I have my money ${myMoney}`)
}).catch((rason) => {
    console.warn(rason);
}).finally(()=>{
    console.log('A seguir ')
})

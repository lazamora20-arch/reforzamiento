import type { GiphyRandomResponse, Gif } from "../data/giphy.response";

const API_KEY = "tUljFgqqeEvaJubiw5GgPK7eY8VN5Rqc";



const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`)

const createImageInsideDOM = (url: string) => {
    const imgElement = document.createElement('img')
    imgElement.src = url;
    document.body.append(imgElement)
}

myRequest
.then( (response) => response.json())
.then ( ( {data}: GiphyRandomResponse ) => {
    const imageURL = data.images.original.url;
    createImageInsideDOM(imageURL);
})
.catch( err => {
    console.error(err)
})
.finally
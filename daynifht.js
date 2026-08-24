let webpeg = document.querySelector('body')
console.log(webpeg)

let b1 = document.querySelector('button')

b1.addEventListener('click', () => {
    webpage.classList.toggle('night')
    if (b1.textContent === '😊') {
        b1.textContent = '🌙'
    } else {
        b1.textContent = '😊'
    }
}

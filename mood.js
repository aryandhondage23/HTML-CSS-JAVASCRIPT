let photo = document.querySelector('img')
console.log(photo)

let buttons = document.querySelectorAll('button')

buttons[0].addEventListener('click', () => {
    photo.src = 'happy.webp'
})

buttons[1].addEventListener('click', () => {
    photo.src = 'sad.jpg'
})

buttons[2].addEventListener('click', () => {
    photo.src = 'normal.png'
})
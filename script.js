const nextbtn = document.getElementById('next')
const prebtn = document.getElementById('previous')
const dots = document.querySelectorAll('.dot')

let i = 0
let j = 4

nextbtn.addEventListener('click' , () => {
    document.querySelector('.content' + (i + 1))
    .classList.remove('show')
    i = (j + i + 1) % j
    document.querySelector('.content' + (i + 1))
    .classList.add('show')
    showDot(i + 1)
})

prebtn.addEventListener('click' , () => {
    document.querySelector('.content' + (i + 1))
    .classList.remove('show')
    i = (j + i - 1) % j
    document.querySelector('.content' + (i + 1))
    .classList.add('show')
    showDot(i + 1)
})

function showDot(num) {
    dots.forEach(dot => {
        dot.style.backgroundColor = "transparent";
    });
    document.querySelector(".section-btn .section-dot span:nth-child(" + num + ")")
    .style.backgroundColor = "#ff416c";
}

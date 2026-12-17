let currentIndex =0;
const image = document.querySelectorAll(`.carousel-image`);

function showSlide(index)
{
    image.forEach((img,i) => {
        img.classList.remove(`active`);
        if (i == index)
        {
            img.classList.add(`active`);
        }
    })
}
function nextSlide()
{
    currentIndex =(currentIndex + 1) % image.length;
    showSlide(currentIndex);
}

function prevSlide()
{
    currentIndex =(currentIndex - 1 + image.length) % image.length;
    showSlide(currentIndex);
}

document.querySelector(`.next`).addEventListener(`click`,nextSlide)
document.querySelector(`.prev`).addEventListener(`click`,prevSlide)
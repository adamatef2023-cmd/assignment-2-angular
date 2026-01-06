

var img1 = document.getElementById('img1');
var img2 = document.getElementById('img2');
var img3 = document.getElementById('img3');
var pastePhoto = document.getElementById('pastePhoto');



document.addEventListener("readystatechange",function(e){
  
    // img3.classList.add('opacity-100');
    photo3();
  
    })
function photo() {
img1.classList.add('opacity-100');
img2.classList.remove('opacity-100');
img3.classList.remove('opacity-100');
var photo = `<img
                alt="testimonial image"
                loading="lazy"
                width="768"
                height="768"
                decoding="async"
                data-nimg="1"
                class="h-full rounded-lg w-full object-cover"
                src="/src/img/avatar1.jpg"
                style="color: transparent"
              />`

pastePhoto.innerHTML=photo;

}
function photo2() {
    img2.classList.add('opacity-100');
    img1.classList.remove('opacity-100');
    img3.classList.remove('opacity-100');
    
    var photo = `<img
                alt="testimonial image"
                loading="lazy"
                width="768"
                height="768"
                decoding="async"
                data-nimg="1"
                class="h-full rounded-lg w-full object-cover"
                src="/src/img/avatar2.jpg"
                style="color: transparent"
              />`

pastePhoto.innerHTML=photo;
    }
    function photo3() {
        img3.classList.add('opacity-100');
        img2.classList.remove('opacity-100');
        img1.classList.remove('opacity-100');
        

        var photo = `<img
                alt="testimonial image"
                loading="lazy"
                width="768"
                height="768"
                decoding="async"
                data-nimg="1"
                class="h-full rounded-lg w-full object-cover"
                src="/src/img/avatar3.jpg"
                style="color: transparent"
              />`

pastePhoto.innerHTML=photo;
        }
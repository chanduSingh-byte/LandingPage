// const child = document.querySelectorAll(".child");
// const main = document.querySelector(".main");
 
// let  data = [];

// for( let i = 1 ; i<=1000;i++){
//  data.push(
//         {name:`Name ${i}`}
//     )
// }



// // console.log(ddddd);


// console.log(data.length)

// const dd = window.addEventListener("load", () => {
//     // main.innerHTML = "";

//     data.forEach(item => {
//         main.innerHTML += `
//             <div class="child">${item.name}</div>
//         `;
//     });
// });

// setTimeout(dd,10000)


const popup = document.querySelector(".popup");
const overlay = document.querySelector(".overlay");
const closeBtn = document.querySelector("#close");

let opened = false;

window.addEventListener("scroll", () => {

    if (window.scrollY > 300 && !opened) {
        popup.classList.add("active");
        overlay.classList.add("active");
        opened = true;
    }

});

closeBtn.addEventListener("click", () => {
    popup.classList.remove("active");
    overlay.classList.remove("active");
});

    //      let c = 0;  // ✅ let instead of const

    // document.getElementById("text").innerHTML = "Let's connect JS to html";
    // document.getElementById("time").innerHTML = "Date: " + Date();

    // const btn = document.getElementById("btn");
    // const countEle = document.getElementById("count");  // ✅ defined here

    // btn.addEventListener("click", onClick);  // ✅ fixed typo

    // function onClick() {
    //     c = c + 1;
    //     countEle.innerHTML = c;

    //     // ✅ Blue for odd, Red for even
    //     if (c % 2 !== 0) {
    //         countEle.style.color = "blue";
    //     } else {
    //         countEle.style.color = "red";
    //     }
    // }
  

    let c = 0;

document.getElementById("text").innerHTML = "Let's connect JS to html";
document.getElementById("time").innerHTML = "Date: " + Date();

const btn = document.getElementById("btn");
const countEle = document.getElementById("count");

btn.addEventListener("click", onClick);


function onClick() {
    c = c + 1;
    countEle.innerHTML = c;
    countEle.style.fontSize=(10+c*10)+"px";
    // Blue for odd, Red for even
    if (c % 2 !== 0) {
        countEle.style.color = "blue";
    } else {
        countEle.style.color = "red";
    }
}
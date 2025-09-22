// console.log("Hello World");

let bodyBg = document.getElementsByTagName("body");
let flag = false;

function changeStyle() {
    for (let i = 0; i < bodyBg.length; i++) {
        if (!flag) {
            bodyBg[i].style.backgroundImage = "url('./Assets/2015-BMW-340i-F30-LCI-Sport-Line-3er-Mediterran-Blau-27.jpg')";
            bodyBg[i].style.backgroundSize = "cover";
            bodyBg[i].style.backgroundPosition = "center";
            bodyBg[i].style.backgroundRepeat = "no-repeat";
        } else {
            bodyBg[i].style.backgroundImage = "none";
            bodyBg[i].style.backgroundColor = "black";
        }
    }
    flag = !flag;
}

let timer = setInterval(changeStyle, 1000);

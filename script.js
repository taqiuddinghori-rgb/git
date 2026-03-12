let count = 0;

function increase(){

    count++;

    let counter = document.getElementById("count");

    counter.innerText = count;

    counter.classList.add("pop");

    setTimeout(() => {
        counter.classList.remove("pop");
    },200);
}   
function like(btn){

    let span = btn.querySelector("span");

    let count = Number(span.innerText);

    count++;

    span.innerText = count;
}

function subscribe(btn){

    if(btn.innerText === "Subscribe"){

        btn.innerText = "Subscribed ✅";

    }else{

        btn.innerText = "Subscribe";
    }
}

function toggleDarkMode(){

    document.body.classList.toggle("dark");
}
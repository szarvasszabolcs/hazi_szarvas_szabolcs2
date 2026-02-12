function letrehoz() {
    let div = document.getElementById("DIV_generalt_lista");
    div.innerHTML = ""; 

    let darab = parseInt(document.getElementById("elemek_szam").value);

    let ol = document.createElement("ol");
    div.appendChild(ol);

    for (let i = 1; i <= darab; i++) {
        let li = document.createElement("li");
        li.innerText = i + ".";
        ol.appendChild(li);
    }
}

function szinez() {
    let n = document.getElementById("nth_n").value;
    let first = document.getElementById("nth_first").value;
    let szin = document.getElementById("szinek_listaja").value;

    let szelektor = `li:nth-child(${n}n+${first})`;

    let elemek = document.querySelectorAll(szelektor);

    elemek.forEach(elem => {
        elem.style.backgroundColor = szin;
    });
}

function szelektorParamterValtozas(kuldo, mi_valtozott) {
    document.getElementById(mi_valtozott).innerHTML = kuldo.value;
}

function szinekTorles() {
    let osszes_li_elem = document.getElementsByTagName("li");

    for (let index = 0; index < osszes_li_elem.length; index++) {
        osszes_li_elem[index].style.backgroundColor = "";
    }
}

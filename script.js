let count1 = 0;
let count2 = 0;
let count3 = 0;

function change1() {
    const a = document.getElementById("d1");
    count1++;
    a.innerHTML = count1;
}


function change2() {
    const a = document.getElementById("d2");
    count2++;
    a.innerHTML = count2;
}

function change3() {
    const a = document.getElementById("d3");
    count3++;
    a.innerHTML = count3;
}

function resetElements() {
    count1=0;
    d1.innerHTML=count1
    count2=0;
    d2.innerHTML=count2
    count3=0;
    d3.innerHTML=count3;

}

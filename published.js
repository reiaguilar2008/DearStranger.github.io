function openLetter(){
    let list=document.getElementById("letterList");
    let letter=document.getElementById("readLetter");
    list.style.opacity='0';
    setTimeout(function(){
        list.style.display='none';
        letter.style.opacity='0';
        letter.style.display='flex';
        setTimeout(function(){
            letter.style.opacity='1';
        },30);
    },300);
}
function backToLetters(){
    let list=document.getElementById("letterList");
    let letter=document.getElementById("readLetter");
    letter.style.opacity='0';
    setTimeout(function(){
        letter.style.display='none';
        list.style.opacity='0';
        list.style.display='flex';
        setTimeout(function(){
            list.style.opacity='1';
        },30);
    },300);
}
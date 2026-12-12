function startWriting(){
    let desk=document.getElementById("desk");
    let writing=document.getElementById("writeSection");
    desk.style.opacity='0';
    setTimeout(function(){
        desk.style.display='none';
        writing.style.opacity='0';
        writing.style.display='flex';
        setTimeout(function(){
            writing.style.opacity='1';
        },30);
    },300);
}

function privateNote(){
    document.getElementById("greeting").textContent="Dear Diary"
}
function publicNote(){
    document.getElementById("greeting").textContent="Dear Stranger"
}

function countCharacters(){
    let letter=document.getElementById("letter");
    let count=letter.value.length;
    document.getElementById("charCount").textContent=count + "/5000"
}

function backToDesk() {
    let desk=document.getElementById("desk");
    let writing=document.getElementById("writeSection");
    writing.style.opacity='0';
    setTimeout(function(){
        writing.style.display='none';
        desk.style.opacity='0';
        desk.style.display='block';
        setTimeout(function(){
            desk.style.opacity='1';
        },30);
    },300);
}
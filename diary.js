function openEntry(){
    let list=document.getElementById("diaryList");
    let entry=document.getElementById("readEntry");
    list.style.opacity='0';
    setTimeout(function(){
        list.style.display='none';
        entry.style.opacity='0';
        entry.style.display='block';
        setTimeout(function(){
            entry.style.opacity='1';
        },30);
    },300);
}
function backToDiary(){
    let list=document.getElementById("diaryList");
    let entry=document.getElementById("readEntry");
    entry.style.opacity='0';
    setTimeout(function(){
        entry.style.display='none';
        list.style.opacity='0';
        list.style.display='block';
        setTimeout(function(){
            list.style.opacity='1';
        },30);
    },300);
}
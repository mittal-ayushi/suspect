
function Popup(title,text){
    document.getElementById("Title").textContent = title;
    document.getElementById("Contents").textContent = text;
    document.getElementById("popup").style.display = "flex";
}

function closebox(){
    document.getElementById("popup").style.display = "none";
}

function showSuspect(n){
    closeaccuse();
    if (n==1) {
        Popup("Suspect 1 : The Gardener", "I didnt do it! I was outside. I was mowing the lawn")
    }
    if (n==2) {
        Popup("Suspect 2 : The Soccer Coarch", "I was running practice drills with the team.")
    }
    if (n==3) {
        Popup("Suspect 3 : The Math Teacher", "I was correcting exam papers!")
    }
    if (n==4) {
        Popup("Suspect 4 : The Principal", "I was sitting in my office")
    }
}
function accuse(){
    closebox()
    document.getElementById("accusepopup").style.display = "flex";
}
function closeaccuse(){
    document.getElementById("accusepopup").style.display = "none";
}
function chooseculprit(n){
    closeaccuse();
    if (n==3){
        Popup("correct")
    }
    else {
        Popup("wrong")
    }
}
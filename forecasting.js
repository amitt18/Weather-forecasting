let img1 = document.getElementById("rainimg");
let img2 = document.getElementById("sunimg");
let img3 = document.getElementById("umimg");
let israining = prompt("is it raining");
if(israining=="Yes"){
    img1.style.display = "block";
img2.style.display = "none";
let haveumb = prompt("Do you have umbrella");
if(haveumb=="yes"){
  img3.style.display = "block";
  console.log("You can go outside");
}
else{
     img3.style.display = "none";
     console.log("stay inside");
}
}
else{
    img1.style.display = "none";
    img2.style.display = "block";
}

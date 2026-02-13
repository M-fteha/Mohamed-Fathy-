let stars = document.getElementById('stars') ;
let moon = document.getElementById("moon") ;
let mountains1 = document.getElementById("mountains1") ;
let mountains2 = document.getElementById("mountains2") ;
let river = document.getElementById("river") ;
let boat = document.getElementById("boat") ;
let firstwebsite= document.querySelector(".firstwebsite");
window.onscroll = function(){
    let value = scrollY ;
    stars.style.left = value + 'px' ;
    moon.style.top = value * 4+ 'px' ;
    mountains1.style.top = value * 1.5  + 'px' ;
    mountains2.style.top = value * 1.2  + 'px' ;
    river.style.top = value   + 'px' ;
    boat.style.left = value * 2   + 'px' ;
    boat.style.top = value + 'px' ;
    firstwebsite.style.fontSize = value *0.5+ 'px' ;
    if(scrollY >= 120) {
        firstwebsite.style.fontSize =120 *0.5+ 'px' ;
        firstwebsite.style.position = "fixed" ;
        if(scrollY >= 442) {
            firstwebsite.style.display = "none" ;
        }else{
            firstwebsite.style.display = "block" ;
        }
    }
        if(scrollY >= 97){
            document.querySelector('.main').style.background ='linear-gradient(#62b0c7,#000000)' ;
        }else{
            document.querySelector('.main').style.background ='linear-gradient(#2a022d,#000000)' ;
        }  
} 

//INTERACTIEPLAN: UITKLAPBAAR NAVIGATIEMENU

//Doel: 
//De bezoeker kan het navigatiemenu openen en sluiten. 

//Gewenste interactie:

//1. De bezoeker klikt op het menu-icoon.
//2. Het navigatiemenu schuift vanaf rechts naar binnen (links).
//3. De bezoeker kan het menu sluiten door op het kruisje te klikken.
//4. Het navigatiemenu schuift vervolgens weer terug naar rechts uit beeld. 


//Benodigde HTML-elementen: 
// - De menu-knop (button): hiermee opent de bezoeker het menu.
// - Het navigatiemenu (nav): bevat de navigatielinks
// - De sluitknop (button): hiermee sluit de bezoeker het menu

//3- STAPPENPLAN: 

//Stap 1: ELEMENT IN DE DOM SELECTEREN
//De menuknop, het navigatiemenu en de sluitknop selecteren
//met JavaScript.

let showMoreButton = document.querySelector('.menu-icon');
let navMenu = document.querySelector('.nav-links');
let closeMenu = document.querySelector('.close-menu');



//Stap 2: EVENT KOPPELEN
// Een click-event toevoegen aan de menuknop en sluitknop.
//Hierdoor kan JavaScript reageren wanneer de bezoeker erop klikt.

showMoreButton.addEventListener('click', openMenu);
closeMenu.addEventListener('click', closeNavigation);

//Stap 3: FEEDBACK TONEN MET EEN CSS CLASS 
//Bij een klik op de menu-knop een CSS-class toevoegen
//aan het navigatiemenu, zodat het menu naar binnen schuift.
//Bij een klik op de sluitknop deze class weer verwijderen, zodat
//het menu terugschuift naar rechts. 


function openMenu() {
    navMenu.classList.add('open');
}

function closeNavigation(){
    navMenu.classList.remove('open');
}
//Resultaat: 
//Het navigatiemenu opent en sluit met een vloeiende schuifbeweging.
//De bezoeker kan het menu makkelijker openen en weer sluiten. 


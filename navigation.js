'use strict';
const mobileMenu = document.querySelector('#menu-button');
const navigation = document.querySelector('#nav');
function openMenu(open){
  navigation.classList.toggle('open',open);
  mobileMenu.setAttribute('aria-expanded',String(open));
  mobileMenu.querySelector('use').setAttribute('href',open?'#close':'#menu');
}
mobileMenu.onclick=()=>openMenu(!navigation.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu-button') && navigation.classList.contains('open'))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navigation.classList.contains('open')){openMenu(false);mobileMenu.focus()}});
window.addEventListener('resize',()=>{if(innerWidth>930)openMenu(false)});

const root=document.documentElement, toggle=document.querySelector('#theme');
function theme(value){
 root.dataset.theme=value;
 toggle.textContent=value==='dark'?'☀ Light':'☾ Dark';
 try{localStorage.setItem('appearance',value)}catch{}
}
try{theme(localStorage.getItem('appearance')||'light')}catch{theme('light')}
toggle.onclick=()=>theme(root.dataset.theme==='dark'?'light':'dark');

const profile = document.querySelector('header details');
let hoverOpened = false;
profile.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse' && !profile.open) {
    profile.open = true;
    hoverOpened = true;
  }
});
profile.addEventListener('pointerleave', () => {
  if (hoverOpened) profile.open = false;
  hoverOpened = false;
});
profile.querySelector('summary').addEventListener('click', event => {
  if (hoverOpened && profile.open) event.preventDefault();
  hoverOpened = false;
});
document.addEventListener('pointerdown', event => {
  if (!profile.contains(event.target)) profile.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') profile.open = false;
});
profile.addEventListener('focusout', event => {
  if (!profile.contains(event.relatedTarget)) profile.open = false;
});

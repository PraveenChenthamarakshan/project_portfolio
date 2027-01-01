const root=document.documentElement, toggle=document.querySelector('#theme');
function theme(value){
 root.dataset.theme=value;
 toggle.textContent=value==='dark'?'☀ Light':'☾ Dark';
 try{localStorage.setItem('appearance',value)}catch{}
}
try{theme(localStorage.getItem('appearance')||'light')}catch{theme('light')}
toggle.onclick=()=>theme(root.dataset.theme==='dark'?'light':'dark');

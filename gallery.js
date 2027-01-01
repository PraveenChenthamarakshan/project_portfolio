const query=new URLSearchParams(location.search);
const grid=document.querySelector('.gallery');
if(grid && query.has('projects')){
  const keys=[...new Set(query.get('projects').split(','))];
  const cards=new Map([...grid.children].map(card=>[card.dataset.key,card]));
  grid.replaceChildren();
  document.querySelector('h1').textContent='Selected projects';
  document.querySelector('.all').hidden=false;
  if(keys.length<=30 && keys.every(key=>cards.has(key))){
    for(const key of keys){
      const card=cards.get(key);
      card.search=query.toString();
      grid.append(card);
    }
  }else{
    grid.textContent='This selection is unavailable.';
  }
}
const back=document.querySelector('#selection');
if(back && query.has('projects')){
  back.search=query.toString();
  back.hidden=false;
}

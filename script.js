
document.addEventListener('DOMContentLoaded',()=>{
 const cal=document.getElementById('cal');
 INK_DATA.forEach(ink=>{
   const b=document.createElement('button');
   b.className='door';
   if(ink.day===25) b.classList.add('day25');
   b.onclick=()=>openCard(ink);
   b.innerHTML = `
     <div class="door-card">
       <img src="images/door.png" alt="Woodland door" class="door-img"/>
       <div class="door-badge">${ink.day}</div>
     </div>
   `;
   cal.appendChild(b);
 });
 document.getElementById('close').onclick=closeCard;
 document.getElementById('overlay').onclick=e=>{if(e.target.id==='overlay')closeCard();}
});
function openCard(ink){
 document.getElementById('cimg').src=ink.image;
 document.getElementById('ctitle').textContent=ink.name;
 document.getElementById('ctype').textContent=ink.type;
 document.getElementById('cdesc').textContent=ink.description;
 document.getElementById('overlay').classList.remove('hidden');
}
function closeCard(){
 document.getElementById('overlay').classList.add('hidden');
}

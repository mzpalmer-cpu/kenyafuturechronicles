const range=document.querySelector('[data-slice]');
if(range){
 const update=()=>range.parentElement.style.setProperty('--cut',range.value+'%');
 range.oninput=update;
 document.querySelectorAll('[data-portion]').forEach(b=>b.onclick=()=>{range.value=b.dataset.portion;update()});
}
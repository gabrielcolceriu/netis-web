(()=>{const d=document.getElementById('drawer');if(!d)return;
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{d.classList.add('open');d.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';d.querySelector('[data-close]').focus()}));
d.querySelector('[data-close]').addEventListener('click',()=>{d.classList.remove('open');d.setAttribute('aria-hidden','true');document.body.style.overflow=''});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&d.classList.contains('open'))d.querySelector('[data-close]').click()});
document.querySelectorAll('[data-tabs]').forEach(t=>{const bs=t.querySelectorAll('[role=tab]');bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>{x.setAttribute('aria-selected','false');document.getElementById(x.getAttribute('aria-controls')).hidden=true});b.setAttribute('aria-selected','true');document.getElementById(b.getAttribute('aria-controls')).hidden=false}))});
document.querySelectorAll('[data-demo-check]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const o=f.querySelector('[data-out]');const btn=f.querySelector('button');btn.setAttribute('aria-busy','true');setTimeout(()=>{btn.removeAttribute('aria-busy');o.hidden=false},700)}));
})();

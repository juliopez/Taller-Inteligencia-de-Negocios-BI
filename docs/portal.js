const series={"2023": [1967540, 2774200, 2056240, 2189290, 3600990, 3365180, 4703630, 3762930, 5879830, 3885260, 5986410, 6329090], "2024": [4263150, 3031720, 1810730, 2311940, 6656550, 4115060, 3999900, 8840080, 8554930, 3829110, 6608190, 7684380], "2025": [5831880, 2814960, 4188380, 5944790, 4573360, 4243570, 6330220, 7970940, 4584590, 6611110, 10086950, 6959950]};
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],fmt=n=>n.toLocaleString("es-CL");
function select(b){for(let x of b.parentElement.children)x.setAttribute('aria-pressed',x===b)}
function draw(y){
 const v=series[y],max=Math.max(...v),m='Ene Feb Mar Abr May Jun Jul Ago Sep Oct Nov Dic'.split(' ');
 $('#total').textContent=fmt(v.reduce((a,b)=>a+b));
 $('#plot').innerHTML='<svg aria-hidden="true" viewBox="0 0 432 164">'+[30,85,140].map(h=>'<path d="M0 '+h+'H432" stroke="#355166" stroke-dasharray="3 4"/>').join('')+v.map((n,i)=>{let h=n/11000000*125;return `<rect x="${i*36+6}" y="${140-h}" width="24" height="${h}" rx="4" fill="${n===max?'#ffbc75':'#66e6c3'}"><title>${m[i]} · ${fmt(n)}</title></rect><text x="${i*36+18}" y="161" font-size="13" text-anchor="middle" fill="#d1dfeb">${m[i]}</text>`}).join('')+'</svg>';
 $('#peak').textContent='Mes con mayor importe · '+m[v.indexOf(max)]+' · '+fmt(max);
 $('#values').innerHTML=v.map((n,i)=>'<div>'+m[i]+' · '+fmt(n)+'</div>').join('')
}
if($('#tabs')){
 draw('2025');all('#tabs button').forEach(b=>b.onclick=()=>{select(b);draw(b.textContent)});
 all('.filters button').forEach(b=>b.onclick=()=>{select(b);all('.stage').forEach(x=>x.hidden=!!b.dataset.group&&!x.classList.contains(b.dataset.group))});
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 $('#search').oninput=e=>{let n=0;for(let x of all('.guides a')){x.hidden=!norm(x.innerText||x.textContent).includes(norm(e.target.value.trim()));if(!x.hidden)n++}$('#results').textContent=n?n+' de 16 guías':'Sin resultados. Prueba con SQL, ETL o Power BI.'}
}
if($('#jump'))$('#jump').onsubmit=e=>{e.preventDefault();location.hash='pregunta-'+$('#jump input').value}

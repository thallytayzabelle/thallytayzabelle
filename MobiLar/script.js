// MobiLar: exemplo didático. Os dados são guardados neste navegador.
const initialOrders=[{id:1001,customer:"Mariana Costa",furniture:"Armário de cozinha",price:4200,deadline:"2026-12-20",status:"Em produção"},{id:1002,customer:"Lucas Ferreira",furniture:"Guarda-roupa",price:3100,deadline:"2026-12-28",status:"Pendente"},{id:1003,customer:"Beatriz Lima",furniture:"Painel para sala",price:1850,deadline:"2026-12-15",status:"Concluído"}];
const initialStock=[{name:"Chapas MDF",qty:18,min:10},{name:"Dobradiças",qty:7,min:12},{name:"Puxadores",qty:25,min:10},{name:"Corrediças",qty:14,min:8}];
let orders=JSON.parse(localStorage.getItem("mobilarOrders"))||initialOrders;
let stock=JSON.parse(localStorage.getItem("mobilarStock"))||initialStock;
const $=id=>document.getElementById(id);
const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>Number(n).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const date=s=>new Date(s+"T12:00:00").toLocaleDateString("pt-BR");
function save(){localStorage.setItem("mobilarOrders",JSON.stringify(orders));localStorage.setItem("mobilarStock",JSON.stringify(stock));}
function pill(s){let cls=s==="Concluído"?"done":s==="Em produção"?"progress":"";return `<span class="pill ${cls}">${s}</span>`;}
function render(){
 $("nOrders").textContent=orders.length;$("nProgress").textContent=orders.filter(o=>o.status==="Em produção").length;
 $("nStock").textContent=stock.reduce((a,s)=>a+Number(s.qty),0);$("nPending").textContent=orders.filter(o=>o.status==="Pendente").length;
 $("recent").innerHTML=orders.slice(-4).reverse().map(o=>`<tr><td>#${o.id}</td><td>${safe(o.customer)}</td><td>${safe(o.furniture)}</td><td>${pill(o.status)}</td></tr>`).join("")||'<tr><td colspan="4">Nenhum pedido cadastrado.</td></tr>';
 renderOrders();renderStock();renderProduction();
 $("low").innerHTML=stock.filter(s=>s.qty<=s.min).map(s=>`<p>${safe(s.name)} — <b>${s.qty} restantes</b></p>`).join("")||"<p class='muted'>Todos os materiais estão acima do mínimo.</p>";
}
function renderOrders(){let q=$("search").value.toLowerCase();$("ordersTable").innerHTML=orders.filter(o=>(o.customer+" "+o.furniture).toLowerCase().includes(q)).map(o=>`<tr><td>#${o.id}</td><td>${safe(o.customer)}</td><td>${safe(o.furniture)}</td><td>${money(o.price)}</td><td>${date(o.deadline)}</td><td>${pill(o.status)}</td><td><button class="link" data-del="${o.id}">Excluir</button></td></tr>`).join("")||'<tr><td colspan="7">Nenhum pedido encontrado.</td></tr>';}
function renderStock(){$("stockTable").innerHTML=stock.map((s,i)=>`<tr><td>${safe(s.name)}</td><td>${s.qty}</td><td>${s.min}</td><td>${s.qty<=s.min?'<span class="pill">Repor</span>':'<span class="pill progress">Disponível</span>'}</td><td><input id="qty${i}" type="number" min="0" value="${s.qty}" style="width:65px"> <button class="link" data-stock="${i}">Salvar</button></td></tr>`).join("");}
function renderProduction(){let active=orders.filter(o=>o.status!=="Concluído");$("productionList").innerHTML=active.map(o=>`<article><h3>#${o.id} · ${safe(o.furniture)}</h3><p>Cliente: ${safe(o.customer)} · Prazo: ${date(o.deadline)}</p><label>Etapa<select data-status="${o.id}"><option ${o.status==="Pendente"?"selected":""}>Pendente</option><option ${o.status==="Em produção"?"selected":""}>Em produção</option><option>Concluído</option></select></label></article>`).join("")||'<div class="panel">Nenhum pedido em andamento.</div>';}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2000);}
function openForm(){$("form").reset();$("dlg").showModal();}
$("add").onclick=openForm;$("addTop").onclick=openForm;$("close").onclick=$("cancel").onclick=()=>$("dlg").close();
$("form").onsubmit=e=>{e.preventDefault();orders.push({id:Math.max(1000,...orders.map(o=>o.id))+1,customer:$("customer").value.trim(),furniture:$("furniture").value.trim(),price:Number($("price").value),deadline:$("deadline").value,status:$("status").value});save();render();$("dlg").close();toast("Pedido cadastrado!");};
$("search").oninput=renderOrders;
document.addEventListener("click",e=>{if(e.target.dataset.del){if(confirm("Excluir este pedido?")){orders=orders.filter(o=>o.id!==Number(e.target.dataset.del));save();render();toast("Pedido excluído.");}}if(e.target.dataset.stock!==undefined){let i=Number(e.target.dataset.stock),v=Number($("qty"+i).value);if(v<0)return;stock[i].qty=v;save();render();toast("Estoque atualizado.");}});
document.addEventListener("change",e=>{if(e.target.dataset.status){orders.find(o=>o.id===Number(e.target.dataset.status)).status=e.target.value;save();render();toast("Etapa atualizada.");}});
function go(page){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===page));document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("title").textContent=({dashboard:"Visão geral",orders:"Pedidos",stock:"Estoque",production:"Produção"})[page];}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>go(b.dataset.page));document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
render();
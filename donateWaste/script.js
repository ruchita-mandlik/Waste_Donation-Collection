// script.js

/* NGOs Data */
const NGOs = [
    { name: "ClothCare Foundation", accepts:["Clothes"], location:"Bandra, Mumbai" },
    { name: "FoodBridge", accepts:["Food"], location:"Andheri, Mumbai" },
    { name: "E-Revive", accepts:["Electronics"], location:"Dadar, Mumbai" },
    { name: "Books for All", accepts:["Books"], location:"Thane, Mumbai" },
    { name: "HomeLift", accepts:["Furniture","Clothes"], location:"Kurla, Mumbai" }
];

/* Local Storage Pickups */
const STORAGE_KEY="pickups_v1";

function loadPickups(){ 
    return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); 
}

function savePickups(data){ 
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); 
}

/* Schedule Pickup */
function schedulePickup(e){
    e.preventDefault();
    const rec = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        itemType: document.getElementById('itemType').value,
        quantity: document.getElementById('quantity').value,
        datetime: document.getElementById('datetime').value,
        address: document.getElementById('address').value,
        status: 'Scheduled'
    };
    const list = loadPickups();
    list.push(rec);
    savePickups(list);
    alert("Pickup scheduled successfully!");
    e.target.reset();
    renderPickups();
}

/* Render NGOs List */
function renderNGOs(){
    if(!document.getElementById('ngoList')) return;
    const f = document.getElementById('filter') ? document.getElementById('filter').value : '';
    const cont = document.getElementById('ngoList'); 
    cont.innerHTML='';
    NGOs.filter(n=>!f||n.accepts.includes(f)).forEach(n=>{
        const div=document.createElement('div');
        div.style.margin='0.5rem 0';
        div.innerHTML=`<b>${n.name}</b><br>Accepts: ${n.accepts.join(', ')}<br>${n.location}`;
        cont.appendChild(div);
    });
}

/* Search NGOs */
function searchNGO(){
    const t = document.getElementById('ngoSearch').value.toLowerCase();
    const cont=document.getElementById('ngoList'); 
    cont.innerHTML='';
    NGOs.filter(n=>n.name.toLowerCase().includes(t)).forEach(n=>{
        const div=document.createElement('div');
        div.style.margin='0.5rem 0';
        div.innerHTML=`<b>${n.name}</b><br>Accepts: ${n.accepts.join(', ')}<br>${n.location}`;
        cont.appendChild(div);
    });
}

/* Render Pickups */
function renderPickups(){
    if(!document.getElementById('pickups')) return;
    const cont=document.getElementById('pickups'); 
    cont.innerHTML='';
    const list=loadPickups();
    const st=document.getElementById('statusFilter') ? document.getElementById('statusFilter').value : 'All';
    list.forEach((p,i)=>{
        if(st!=='All' && p.status!==st) return;
        const div=document.createElement('div'); 
        div.style.margin='0.5rem 0';
        div.innerHTML=`
          <b>${p.itemType}</b> — ${p.quantity}<br>${p.address}<br><em>${new Date(p.datetime).toLocaleString()}</em><br>
          <b>Status:</b> ${p.status}<br>
          <button onclick="updateStatus(${i},'Completed')">Mark Completed</button>
          <button onclick="updateStatus(${i},'Cancelled')">Cancel</button>
        `;
        cont.appendChild(div);
    });
}

function updateStatus(i,s){ 
    const l=loadPickups(); 
    l[i].status=s; 
    savePickups(l); 
    renderPickups(); 
}

/* Geolocation */
function fillLocation(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(p=>{
            document.getElementById('lat').value=p.coords.latitude.toFixed(5);
            document.getElementById('lng').value=p.coords.longitude.toFixed(5);
        });
    }
}

/* Initial Render */
document.addEventListener('DOMContentLoaded',()=>{
    renderNGOs();
    renderPickups();
});

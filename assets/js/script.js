
document.addEventListener("DOMContentLoaded",()=>{

AOS.init();

// ======================
// TAMU DARI URL
// ======================

const params = new URLSearchParams(window.location.search)
const tamu = params.get("to")

const namaTamu = document.getElementById("namaTamu")

if(tamu && namaTamu){
namaTamu.innerText = tamu
}

// ======================
// COUNTDOWN
// ======================

const tanggal = new Date("Dec 20, 2026 10:00:00").getTime()

const timer = setInterval(()=>{

const sekarang = new Date().getTime()
const jarak = tanggal - sekarang

if(jarak < 0){
clearInterval(timer)
return
}

const hari = Math.floor(jarak/(1000*60*60*24))
const jam = Math.floor((jarak%(1000*60*60*24))/(1000*60*60))
const menit = Math.floor((jarak%(1000*60*60))/(1000*60))
const detik = Math.floor((jarak%(1000*60))/1000)

document.getElementById("hari").innerText = hari
document.getElementById("jam").innerText = jam
document.getElementById("menit").innerText = menit
document.getElementById("detik").innerText = detik

},1000)


// ======================
// BUKA UNDANGAN
// ======================

window.bukaUndangan = function(){

const opening = document.getElementById("opening")
const musik = document.getElementById("musik")

if(musik){
musik.play().catch(()=>{})
}

opening.style.opacity = "0"

setTimeout(()=>{
opening.style.display="none"
},800)

}


// ======================
// FLOATING HEART
// ======================

const hearts = document.getElementById("hearts")

if(hearts){

for(let i=0;i<15;i++){

const heart = document.createElement("span")
heart.innerHTML="💗"
heart.className="floating"

heart.style.left=Math.random()*100+"%"
heart.style.animationDuration=(6+Math.random()*5)+"s"

hearts.appendChild(heart)

}

}


// ======================
// MAP
// ======================

const mapElement = document.getElementById("map")

if(mapElement){

const lokasi=[-6.200000,106.816666]

const map = L.map("map").setView(lokasi,15)

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
maxZoom:19
}).addTo(map)

L.marker(lokasi)
.addTo(map)
.bindPopup("Lokasi Pernikahan")
.openPopup()

}

})

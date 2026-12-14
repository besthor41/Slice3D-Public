const icerikler = {};

window.addEventListener("DOMContentLoaded", function () {
	const k = document.getElementById("icerik");
	if (!k) return;
	icerikler[1] = document.getElementById("icerik").innerHTML;
	icerikler[2] = `<h2>Slice3D EULA</h2><p>Lisans sözleşmesini indirmek için tıklayın.</p><button class="indirbtn" onclick="mesajGoster('Bu işlem şu anda mevcut değil.')">EULA İndir</button>`;
	icerikler[3] = `<h2>Slice3D Kılavuz</h2><p>Kullanma kılavuzunu indirmek için tıklayın.</p><button class="indirbtn" onclick="mesajGoster('Bu işlem şu anda mevcut değil.')">Kılavuzu İndir</button>`;
	icerikler[4] = `<h2>Hazır Projeler</h2><p>Örnek modelleme projeleri burada yer alacak.</p><button class="indirbtn" onclick="mesajGoster('Bu işlem şu anda mevcut değil.')">Örnek Proje</button>`;
});

function bolumGoster(no) {
	document.getElementById("icerik").innerHTML = icerikler[no];
}
function startuse() {
	window.location.href = "download.html";
}
function menuAcKapat() {
	document.getElementById("kayanmenu").classList.toggle("acik");
}
function mesajGoster(yazi) {
	document.getElementById("mesajyazi").textContent = yazi;
	document.getElementById("mesajarka").classList.add("acik");
}
function mesajKapat() {
	document.getElementById("mesajarka").classList.remove("acik");
}

function sekmeDegistir(event, sekmeID) {
    let icerikler = document.querySelectorAll('.tab-content');
    icerikler.forEach(function(icerik) {
        icerik.classList.remove('active');
    });

    let butonlar = document.querySelectorAll('.tab-btn');
    butonlar.forEach(function(buton) {
        buton.classList.remove('active');
    });

    document.getElementById(sekmeID).classList.add('active');
    event.currentTarget.classList.add('active');
}

function girisKontrol(event) {
    event.preventDefault(); 
    
    let tckn = document.getElementById('tckn').value;
    let sifre = document.getElementById('sifre').value;
    let uyari = document.getElementById('giris-uyari');

    if (tckn.trim() === '' || sifre.trim() === '') {
        uyari.style.display = 'block';
    } else {
        uyari.style.display = 'none';
        alert('Giriş başarılı, yönlendiriliyorsunuz...');
    }
}
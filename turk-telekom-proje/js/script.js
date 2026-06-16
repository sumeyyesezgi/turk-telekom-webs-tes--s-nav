// İletişim formu kontrolü (Zorunlu JavaScript Etkileşimi)
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('iletisimFormu');
    
    // Eğer sayfada form varsa bu kodu çalıştır
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Sayfanın yenilenmesini engeller
            
            const adSoyad = document.getElementById('adSoyad').value;
            const mesaj = document.getElementById('mesaj').value;
            const uyariAlani = document.getElementById('formUyari');
            
            if (adSoyad.trim() === '' || mesaj.trim() === '') {
                uyariAlani.style.display = 'block';
                uyariAlani.textContent = 'Lütfen ad soyad ve mesaj alanlarını eksiksiz doldurunuz.';
            } else {
                uyariAlani.style.display = 'block';
                uyariAlani.style.color = 'green';
                uyariAlani.textContent = 'Mesajınız başarıyla iletildi! (Test amaçlıdır)';
                form.reset(); // Formu temizle
            }
        });
    }
});
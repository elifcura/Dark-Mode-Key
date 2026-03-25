const themeBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

// 1. Sayfa yüklendiğinde hafızayı kontrol et
if (currentTheme === 'dark') {
    document.body.classList.add('dark-theme');
}

// 2. Butona tıklandığında çalışacak fonksiyon
themeBtn.addEventListener('click', () => {
    // ClassList toggle ile sınıfı ekle/çıkar
    document.body.classList.toggle('dark-theme');

    // 3. Mevcut durumu localStorage'a kaydet (Kritik Kısım)
    if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});
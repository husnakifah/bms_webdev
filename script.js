// Tulis JS DOM manipulation kamu di sini!

// === Quest 1 ===

// 1. Ambil logo (class="logo")
    const logoElement = document.querySelector('.logo');

// 2. Klik logo → alert (contoh: alert('Selamat datang!'))
    if (logoElement) {
      logoElement.addEventListener('click', function() {
        alert('Selamat datang!');
        });
    }
// === Quest 2 ===

// 3. Ambil semua kartu (.card)
    const allCards = document.querySelectorAll('.card');

// 4. Klik kartu → alert isi kartunya (hint: card.querySelector('p').textContent)
allCards.forEach(function(card) {
      card.addEventListener('click', function() {
        let textContent = card.textContent;
    
       const innerParagraph = card.querySelector('p');
        if (innerParagraph) {
        textContent = innerParagraph.textContent;
        }
    
        alert(textContent.trim());
    });
    });
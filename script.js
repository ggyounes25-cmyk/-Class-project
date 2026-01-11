// إضافة تفاعل عند الضغط على البطاقة لإظهار الجواب
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', function() {
        const answer = this.querySelector('.answer');
        
        // تبديل ظهور الجواب بحركة ناعمة
        if (answer.style.display === 'block') {
            answer.style.display = 'none';
        } else {
            answer.style.display = 'block';
        }
    });
});

// رسالة ترحيب فخمة في الكونسول
console.log("Welcome to Saadia Damani's Class Project 2026");
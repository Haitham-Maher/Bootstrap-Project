document.getElementById('copyBtn').addEventListener('click', function () {
  const textarea = document.getElementById('translate');
  const text = textarea.value;

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => alert('تم نسخ النص'))
      .catch(err => console.error('فشل في النسخ:', err));
  } else {
    // Fallback للمستعرضات القديمة
    const tmp = document.createElement('textarea');
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand('copy');
      alert('تم نسخ النص');
    } catch (err) {
      console.error('فشل في النسخ (fallback):', err);
    }
    document.body.removeChild(tmp);
  }
});




document.getElementById('copyBtn-2').addEventListener('click', function () {
  const textarea = document.getElementById('translate');
  const text = textarea.value;

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => alert('تم نسخ النص'))
      .catch(err => console.error('فشل في النسخ:', err));
  } else {
    // Fallback للمستعرضات القديمة
    const tmp = document.createElement('textarea');
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand('copy');
      alert('تم نسخ النص');
    } catch (err) {
      console.error('فشل في النسخ (fallback):', err);
    }
    document.body.removeChild(tmp);
  }
});





document.getElementById('copyBtn-3').addEventListener('click', function () {
  const textarea = document.getElementById('translate');
  const text = textarea.value;

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => alert('تم نسخ النص'))
      .catch(err => console.error('فشل في النسخ:', err));
  } else {
    // Fallback للمستعرضات القديمة
    const tmp = document.createElement('textarea');
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand('copy');
      alert('تم نسخ النص');
    } catch (err) {
      console.error('فشل في النسخ (fallback):', err);
    }
    document.body.removeChild(tmp);
  }
});



document.addEventListener('DOMContentLoaded', function() {
  var el = document.querySelector('#carouselExampleDark');
  if (!el) {
    console.error('عنصر الكاروسيل غير موجود');
    return;
  }
  var carousel = new bootstrap.Carousel(el, {
    interval: 3000, // سرعة التنقل بالمللي ثانية
    ride: 'carousel'
  });
});
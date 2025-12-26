const WHATSAPP_NUMBER = "201024726909";
const WHATSAPP_TEXT = "مرحباً%20من%20شركة%20عزت%20علي%20أرغب%20في%20الاستفسار%20عن%20المنتجات%20بالجملة";

document.addEventListener('DOMContentLoaded', () => {

  const waBtn = document.getElementById('whatsappBtn');
  if (waBtn) waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`;


  const printBtn = document.getElementById('printCatalog');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('.img-wrap img').forEach(img => {
    img.addEventListener('error', () => {
      img.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width=\"600\" height=\"400\"><rect width=\"100%\" height=\"100%\" fill=\"%23f3f6f8\"/><text x=\"50%\" y=\"50%\" dominant-baseline=\"middle\" text-anchor=\"middle\" fill=\"%236b7280\" font-size=\"20\">الصورة غير متاحة</text></svg>';
    });
  });
});




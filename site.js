document.documentElement.classList.add('js');
for (const el of document.querySelectorAll('[data-print]')) el.addEventListener('click',()=>window.print());

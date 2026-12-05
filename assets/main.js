(function(){var b=document.querySelector('.burger'),m=document.getElementById('mobilemenu');if(!b||!m)return;
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');b.innerHTML=o?'&times;':'&#9776;';});
window.addEventListener('resize',function(){if(window.innerWidth>900){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.innerHTML='&#9776;';}});})();

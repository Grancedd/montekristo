(function(){
  var fl=document.querySelector('.lyr.far'),nl=document.querySelector('.lyr.near');
  var m=document.getElementById('m'),m2=document.getElementById('m2'),mark=document.getElementById('mark');
  function gauge(){
    var d=document.documentElement,vh=window.innerHeight,max=d.scrollHeight-vh;
    var p=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0,depth=Math.round(p*40);
    m.textContent=depth;m2.textContent=depth;
    mark.style.top=(96+p*(vh-96-48))+'px';
    fl.style.transform='translateY('+(-p*vh*.10)+'px)';nl.style.transform='translateY('+(-p*vh*.24)+'px)';
  }
  var t=false;
  window.addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(function(){t=false;gauge()})}},{passive:true});
  window.addEventListener('resize',gauge);
  var f=document.getElementById('f');
  if(f)f.addEventListener('submit',function(e){
    e.preventDefault();
    var body='Имя: '+f.name.value+'\nКонтакт: '+f.contact.value+'\n\n'+f.msg.value;
    window.location.href='mailto:interoko.69@mail.ru?subject='+encodeURIComponent('Сообщение с сайта Монте Кристо')+'&body='+encodeURIComponent(body);
  });
  var lb=document.getElementById('lb');
  if(lb){
    var li=lb.querySelector('img');
    document.querySelectorAll('.gal img').forEach(function(im){
      im.addEventListener('click',function(){li.src=im.src;li.alt=im.alt;if(lb.showModal)lb.showModal();});
    });
    lb.querySelector('button').addEventListener('click',function(){lb.close()});
    lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
  }
  gauge();
})();
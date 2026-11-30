(function(){
  /* Drop an approved Spain track in assets/audio/ and set AUDIO_SRC
     to its relative path, e.g. 'assets/audio/mi-tema.mp3'. Until then,
     pressing play shows a gentle "Próximamente" state.
     Do not reuse the Brasil track. */
  var AUDIO_SRC = '';

  var d=document;
  var toggle=d.querySelector('.nav-toggle');
  var nav=d.getElementById('nav');
  if(toggle && nav){
    toggle.addEventListener('click', function(){
      var open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded','false');
      });
    });
  }

  var pill=d.getElementById('wave-player');
  var audio=d.getElementById('viaje-audio');
  var soon=d.getElementById('soon-msg');
  if(pill && audio){
    if(AUDIO_SRC){
      audio.src=AUDIO_SRC;
      var playingLabel='Pausar la música del viaje';
      var pausedLabel='Reproducir la música del viaje';
      function setState(on){
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
        pill.setAttribute('aria-label', on ? playingLabel : pausedLabel);
        if(soon){ soon.hidden=true; soon.classList.remove('show'); }
      }
      pill.addEventListener('click', function(){
        if(audio.paused){
          var play=audio.play();
          if(play && play.catch) play.catch(function(){ setState(false); });
        } else {
          audio.pause();
        }
      });
      audio.addEventListener('play', function(){ setState(true); });
      audio.addEventListener('pause', function(){ setState(false); });
      audio.addEventListener('ended', function(){ setState(false); audio.currentTime=0; });
    } else {
      pill.addEventListener('click', function(){
        if(!soon) return;
        soon.hidden=false;
        soon.classList.add('show');
        soon.textContent='Próximamente';
        pill.setAttribute('aria-label', 'Música del viaje (próximamente)');
      });
    }
  }

  var form=d.getElementById('news-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var honey=form.querySelector('[name="_honey"]');
      if(honey && honey.value) return;
      var msg=form.querySelector('.form-msg');
      var btn=form.querySelector('.news-btn') || form.querySelector('button');
      var data=new FormData(form);
      btn.disabled=true;
      fetch('https://formsubmit.co/ajax/spain@jcmsite.com',{
        method:'POST',
        headers:{'Accept':'application/json'},
        body:data
      }).then(function(r){
        return r.json().then(function(j){
          if(!r.ok) throw j;
          return j;
        }, function(){
          if(!r.ok) throw new Error('fail');
          return {};
        });
      }).then(function(){
        window.location.href='thanks/';
      }).catch(function(){
        if(msg){
          msg.textContent='Algo salió mal. Inténtelo de nuevo o escriba a spain@jcmsite.com.';
          msg.className='form-msg err';
          msg.hidden=false;
        }
        btn.disabled=false;
      });
    });
  }
})();

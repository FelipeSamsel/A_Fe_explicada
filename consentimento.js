// Aviso de cookies: o pixel da Meta e o script do painel só carregam depois de "Aceitar".
(function(){
  // Passa os parâmetros do anúncio (URL) para o checkout da Hotmart. Não guarda nada no navegador.
  (function(){
    var q = new URLSearchParams(location.search);
    document.querySelectorAll('a[href*="pay.hotmart.com"]').forEach(function(a){
      var u = new URL(a.href);
      q.forEach(function(v,k){ if(/^(utm_(source|medium|campaign|content|term)|xcod|src|sck)$/.test(k)) u.searchParams.set(k,v); });
      if(q.get("utm_content") && !u.searchParams.has("src")) u.searchParams.set("src", q.get("utm_content"));
      a.href = u.toString();
    });
  })();

  var PIXEL_ID = "1168922335683771", FADS_AREA = "5ed927522ce73419db4b0458";
  var CHAVE = "afe-consentimento", VALIDADE = 180*24*60*60*1000;
  var carregado = false;

  function ler(){
    try{ var c = JSON.parse(localStorage.getItem(CHAVE)); return c && Date.now()-c.data < VALIDADE ? c.escolha : null; }
    catch(e){ return null; }
  }
  function guardar(v){ try{ localStorage.setItem(CHAVE, JSON.stringify({escolha:v, data:Date.now()})); }catch(e){} }

  function ligarPixel(){
    if(!PIXEL_ID || carregado) return;
    carregado = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
    if(document.querySelector("[data-checkout]")) {
      fbq("track", "ViewContent", {content_name:"A Fé Explicada"});
      if(FADS_AREA){ var t = document.createElement("script"); t.src = "https://fads-tsc.vercel.app/track.js"; t.setAttribute("data-area", FADS_AREA); document.head.appendChild(t);
        var l = document.createElement("script"); l.src = "https://gui-dashboard-bice.vercel.app/live.js"; l.setAttribute("data-area", FADS_AREA); l.setAttribute("data-offer", "A Fé Explicada"); document.head.appendChild(l); }
    }
  }
  document.addEventListener("click", function(ev){
    var a = ev.target.closest && ev.target.closest("[data-checkout]");
    if(a && carregado && ler()==="aceite"){
      var completo = a.dataset.checkout==="completo";
      fbq("track", "InitiateCheckout", {value: completo?14.90:9.90, currency:"EUR", content_name: completo?"A Fé Explicada + 3 bónus":"A Fé Explicada"});
    }
  });

  function apagarCookiesMeta(){
    ["_fbp","_fbc"].forEach(function(n){ document.cookie = n+"=; Max-Age=0; path=/"; document.cookie = n+"=; Max-Age=0; path=/; domain=."+location.hostname; });
    document.cookie = "_tuid=; Max-Age=0; path=/"; document.cookie = "fads_uid=; Max-Age=0; path=/";
    try{ ["fads_uid","_tuid","_tutm","_tfbc","_tfbclid"].forEach(function(k){ localStorage.removeItem(k); }); }catch(e){}
  }
  function escolher(v){
    var antes = ler(); guardar(v);
    var c = document.getElementById("aviso-cookies"); if(c) c.remove();
    if(v==="aceite") ligarPixel();
    else { apagarCookiesMeta(); if(antes==="aceite" && carregado) location.reload(); }
  }
  function mostrar(){
    if(document.getElementById("aviso-cookies")) return;
    var s = document.createElement("style");
    s.textContent = "#aviso-cookies{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#1f1f1f;border:1px solid #e3dccb;border-radius:14px;box-shadow:0 12px 40px rgba(15,15,26,.3);padding:16px;font:15px/1.5 system-ui,sans-serif;text-align:left}#aviso-cookies a{color:#791c27}#aviso-cookies div{display:flex;gap:10px;margin-top:12px}#aviso-cookies button{flex:1;padding:12px;border-radius:10px;border:2px solid #791c27;background:#fff;color:#791c27;font:600 15px system-ui,sans-serif;cursor:pointer}";
    document.head.appendChild(s);
    var c = document.createElement("section");
    c.id = "aviso-cookies"; c.setAttribute("role","region"); c.setAttribute("aria-label","Aviso de cookies");
    c.innerHTML = '<p>Com a tua autorização, usamos cookies de marketing, nossos e da Meta, para medir os resultados dos nossos anúncios. Podes recusar e continuar a ver a página normalmente. Sabe mais na <a href="privacidade.html#cookies">Política de Privacidade</a>.</p><div><button type="button" data-v="recusado">Recusar</button><button type="button" data-v="aceite">Aceitar</button></div>';
    c.querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ escolher(b.dataset.v); }); });
    document.body.appendChild(c);
  }
  document.querySelectorAll("[data-gerir-cookies]").forEach(function(a){ a.addEventListener("click", function(ev){ ev.preventDefault(); mostrar(); }); });

  var escolha = ler();
  if(escolha==="aceite") ligarPixel();
  else if(!escolha && PIXEL_ID) mostrar();
})();

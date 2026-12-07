// Language picker: the globe in the header. Translation is done by Google Translate, loaded only once a language is chosen
// (or was chosen on an earlier visit), so the pages stay light for everyone else. Google's own bar is hidden in site.css.
(() => {
  const L = [['en','English (original)'],['de','Deutsch'],['fr','Français'],['es','Español'],['pt','Português'],['it','Italiano'],['nl','Nederlands'],['pl','Polski'],['sv','Svenska'],['da','Dansk'],['no','Norsk'],['fi','Suomi'],['is','Íslenska'],['cs','Čeština'],['sk','Slovenčina'],['hu','Magyar'],['ro','Română'],['bg','Български'],['el','Ελληνικά'],['hr','Hrvatski'],['sr','Српски'],['sl','Slovenščina'],['et','Eesti'],['lv','Latviešu'],['lt','Lietuvių'],['ru','Русский'],['uk','Українська'],['be','Беларуская'],['ca','Català'],['gl','Galego'],['eu','Euskara'],['ga','Gaeilge'],['cy','Cymraeg'],['sq','Shqip'],['mt','Malti'],['tr','Türkçe'],['ar','العربية'],['fa','فارسی'],['he','עברית'],['ur','اردو'],['hi','हिन्दी'],['bn','বাংলা'],['ta','தமிழ்'],['te','తెలుగు'],['mr','मराठी'],['gu','ગુજરાતી'],['kn','ಕನ್ನಡ'],['ml','മലയാളം'],['pa','ਪੰਜਾਬੀ'],['ne','नेपाली'],['si','සිංහල'],['id','Bahasa Indonesia'],['ms','Bahasa Melayu'],['tl','Filipino'],['vi','Tiếng Việt'],['th','ไทย'],['km','ខ្មែរ'],['my','မြန်မာ'],['zh-CN','简体中文'],['zh-TW','繁體中文'],['ja','日本語'],['ko','한국어'],['kk','Қазақша'],['uz','Oʻzbekcha'],['ka','ქართული'],['hy','Հայերեն'],['az','Azərbaycanca'],['mn','Монгол'],['sw','Kiswahili'],['af','Afrikaans'],['am','አማርኛ'],['zu','isiZulu'],['ha','Hausa'],['yo','Yorùbá']];
  const btn = document.querySelector('.lang-btn');
  if (!btn) return;
  const cur = (document.cookie.match(/(?:^|; )googtrans=\/[^/]*\/([^;]+)/) || [])[1] || 'en';
  const pop = document.createElement('div');
  pop.className = 'lang-pop notranslate';
  pop.translate = false;
  pop.hidden = true;
  pop.setAttribute('role', 'menu');
  pop.innerHTML = L.map(([c, n]) => `<button type="button" role="menuitem" lang="${c}" data-l="${c}"${c === cur ? ' aria-current="true"' : ''}>${n}</button>`).join('');
  btn.parentNode.insertBefore(pop, btn.nextSibling);
  const host = document.createElement('div');
  host.id = 'google_translate_element';
  host.className = 'notranslate';
  document.body.appendChild(host);
  const setCookie = v => {
    const d = location.hostname, past = 'expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
    document.cookie = `googtrans=;${past}`;
    document.cookie = `googtrans=;${past};domain=${d}`;
    if (v) { document.cookie = `googtrans=/en/${v};path=/`; document.cookie = `googtrans=/en/${v};path=/;domain=${d}`; }
  };
  // Keep the product and brand names in English when the page is translated.
  const keepNames = () => {
    const re = /(Cosmic Nightscapes|Stack Timelapse|NightWindow)/g;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const hits = [];
    for (let n; (n = w.nextNode());) if (n.nodeValue.search(re) >= 0 && !n.parentNode.closest('script,style,.notranslate')) hits.push(n);
    hits.forEach(n => {
      const f = document.createDocumentFragment();
      n.nodeValue.split(re).forEach((p, i) => {
        if (i % 2) { const e = document.createElement('span'); e.className = 'notranslate'; e.translate = false; e.textContent = p; f.appendChild(e); }
        else if (p) f.appendChild(document.createTextNode(p));
      });
      n.parentNode.replaceChild(f, n);
    });
  };
  const load = () => {
    keepNames();
    window.gtInit = () => new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
    const s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=gtInit';
    s.async = true;
    document.head.appendChild(s);
  };
  if (cur !== 'en') { btn.classList.add('on'); load(); }
  const close = () => { pop.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', e => { e.stopPropagation(); pop.hidden = !pop.hidden; btn.setAttribute('aria-expanded', String(!pop.hidden)); });
  pop.addEventListener('click', e => {
    const b = e.target.closest('button[data-l]');
    if (!b) return;
    setCookie(b.dataset.l === 'en' ? '' : b.dataset.l);
    location.reload();
  });
  document.addEventListener('click', e => { if (!e.target.closest('.lang-pop')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { close(); btn.focus(); } });
})();

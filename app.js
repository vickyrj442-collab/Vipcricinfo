const panel = document.getElementById('contentPanel');
const views = {
  home: ['BUILD STATUS','VIP Cricinfo is getting ready','This is the first working design prototype. Match cards currently use sample data — live scores, commentary, player databases and news feeds will be connected in the next steps using a cricket data provider.'],
  live: ['LIVE SCORES','Live match centre','The live-score connection is not active yet. Next we will connect a cricket API for score, overs, wickets, run rate and ball-by-ball commentary.'],
  series: ['TOURNAMENTS','Series & fixtures','Upcoming series, match schedules, results, squads and points tables will appear here after the data connection is added.'],
  news: ['THE LATEST','Cricket news','This section is ready for verified cricket headlines and article links. We will connect a news source in a later step.'],
  stats: ['PLAYER DATABASE','Stats & records','Player profiles, batting averages, strike rates, bowling figures and career records are planned for this section.']
};
function showView(view){
  const data=views[view]||views.home;
  panel.innerHTML=`<p class="eyebrow">${data[0]}</p><h2>${data[1]}</h2><p>${data[2]}</p>`;
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.view===view));
  panel.scrollIntoView({behavior:'smooth',block:'nearest'});
}
document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',()=>showView(el.dataset.view)));
document.getElementById('searchBtn').addEventListener('click',()=>alert('Search will be added in the next build step.'));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}

// Friends' web version only.
// On an iPhone, Safari and the Home Screen version keep separate entries, so the Home Screen comes first.
(function(){
  if(navigator.standalone===false&&!Object.keys(logs).length&&!getSettings().started){
    var el=document.getElementById('home-first');
    el.hidden=false;document.body.classList.add('greeting');el.querySelector('h1').focus({preventScroll:true});
  }
})();
function skipHome(){
  document.getElementById('home-first').hidden=true;
  if(document.getElementById('welcome').hidden)document.body.classList.remove('greeting');
  else document.querySelector('#welcome h1').focus({preventScroll:true});
}

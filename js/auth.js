// Shared auth state for header
(function(){
  const u = JSON.parse(localStorage.getItem('currentUser')||'null');
  const icon = document.getElementById('profileIcon');
  const label = document.getElementById('profileLabel');
  if(u && icon && label){
    label.textContent = 'Hi, ' + (u.name||u.email).split(' ')[0];
    icon.href = '#';
    icon.title = 'Click to sign out';
    icon.addEventListener('click', function(e){
      e.preventDefault();
      if(confirm('Sign out?')){
        localStorage.removeItem('currentUser');
        location.reload();
      }
    });
  }
})();

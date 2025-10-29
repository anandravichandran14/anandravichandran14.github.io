// Initialize Firebase and Realtime Database
(function(){
  if(typeof firebase === 'undefined' || !firebase.initializeApp){
    console.error('Firebase SDK not loaded. Make sure firebase-app.js and firebase-database.js are included.');
    return;
  }
  firebase.initializeApp(firebaseConfig);
  const db = firebase.database();

  const form = document.getElementById('messageForm');
  const messagesDiv = document.getElementById('messages');
  const sendBtn = document.getElementById('sendBtn');

  // Helper: sanitize strings (very basic)
  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, function(m){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'})[m]; });
  }

  // Relative time
  function timeAgo(ts){
    if(!ts) return '';
    const now = Date.now();
    const diff = Math.max(0, now - ts);
    const sec = Math.floor(diff/1000);
    if(sec < 10) return 'just now';
    if(sec < 60) return sec + 's ago';
    const min = Math.floor(sec/60);
    if(min < 60) return min + 'm ago';
    const hrs = Math.floor(min/60);
    if(hrs < 24) return hrs + 'h ago';
    const days = Math.floor(hrs/24);
    return days + 'd ago';
  }

  // Render messages (data is object of {id: {name,text,timestamp}})
  function renderMessages(data){
    messagesDiv.innerHTML = '';
    if(!data) return;
    // create array sorted by timestamp desc
    const arr = Object.keys(data).map(id => ({ id, ...data[id] }))
                 .sort((a,b)=> (b.timestamp||0) - (a.timestamp||0));
    arr.forEach(msg => {
      const card = document.createElement('div');
      card.className = 'msg-card';
      const avatar = document.createElement('div');
      avatar.className = 'avatar';
      avatar.textContent = (msg.name || 'Anon').slice(0,2).toUpperCase();
      const body = document.createElement('div');
      body.className = 'msg-body';
      const meta = document.createElement('div');
      meta.className = 'msg-meta';
      const nameEl = document.createElement('div');
      nameEl.className = 'msg-name';
      nameEl.textContent = msg.name || 'Anonymous';
      const timeEl = document.createElement('div');
      timeEl.className = 'msg-time';
      timeEl.textContent = timeAgo(msg.timestamp);
      meta.appendChild(nameEl);
      meta.appendChild(timeEl);
      const textEl = document.createElement('div');
      textEl.className = 'msg-text';
      textEl.innerHTML = escapeHtml(msg.text || '');
      body.appendChild(meta);
      body.appendChild(textEl);
      card.appendChild(avatar);
      card.appendChild(body);
      messagesDiv.appendChild(card);
    });
  }

  // Listen for changes
  const messagesRef = db.ref('messages');
  messagesRef.on('value', snapshot => {
    const data = snapshot.val();
    renderMessages(data);
  }, err => {
    console.error('Realtime DB error:', err);
  });

  // Handle new message
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim() || 'Anonymous';
    const text = document.getElementById('message').value.trim();
    if(!text) return;
    sendBtn.disabled = true;
    // push to db
    messagesRef.push({
      name: name,
      text: text,
      timestamp: Date.now()
    }).then(()=>{
      form.reset();
      sendBtn.disabled = false;
    }).catch(err=>{
      console.error(err);
      alert('Failed to post message.');
      sendBtn.disabled = false;
    });
  });

  // Update relative timestamps every 20 seconds
  setInterval(()=>{
    // update time text for each .msg-time element by re-rendering relative times
    const nodes = document.querySelectorAll('.msg-card');
    nodes.forEach(node=>{
      const timeEl = node.querySelector('.msg-time');
      if(!timeEl) return;
      // we stored timestamp as data attribute? no — easier: re-fetch data from DB snapshot
    });
    // quick approach: re-get data snapshot and re-render
    messagesRef.once('value').then(s=> renderMessages(s.val()));
  }, 20000);

})();

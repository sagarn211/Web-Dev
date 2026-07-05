(async function(){
  try{
    const res = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'student@example.com', password: 'student123' })
    });
    const text = await res.text();
    console.log('status', res.status);
    console.log('body', text);
  } catch(err){
    console.error('request error', err.message);
  }
})();
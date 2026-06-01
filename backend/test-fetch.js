const base="http://localhost:5000/api/v1";
(async ()=>{
 try {
  let resp = await fetch(`${base}/auth/register`, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({name:"testuser", email:"test-user@example.com", password:"123456"})});
  console.log("register status", resp.status);
  console.log(await resp.text());
  resp = await fetch(`${base}/auth/login`, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email:"test-user@example.com", password:"123456"})});
  console.log("login status", resp.status);
  const loginText = await resp.text();
  console.log(loginText);
  if (resp.ok) {
    const data = JSON.parse(loginText);
    const token = data.token;
    const createResp = await fetch(`${base}/tasks`, {method:"POST", headers:{"Content-Type":"application/json","Authorization":`Bearer ${token}`}, body:JSON.stringify({title:"hello"})});
    console.log("task status", createResp.status);
    console.log(await createResp.text());
  }
 } catch(e) { console.error(e); }
})();

import { useState } from 'react';
import { registerUser, verifyPin } from './step7_auth.js';
export default function Step7Auth(){
  const [authed,setAuthed]=useState(()=>localStorage.getItem('hisabx_authed')==='1');
  const [mode,setMode]=useState('login');
  const [mobile,setMobile]=useState(''); const [name,setName]=useState('');
  const [pin,setPin]=useState(''); const [cpin,setCpin]=useState('');
  const [pic,setPic]=useState(''); const [msg,setMsg]=useState('');
  const pickPic=(e)=>{ const f=e.target.files?.[0]; if(!f) return; const r=new FileReader(); r.onload=()=>setPic(r.result); r.readAsDataURL(f); };
  const doRegister=async()=>{ try{ if(pin!==cpin) throw new Error('Confirm PIN মিলে নাই'); const u=await registerUser({mobile,name,pin,profilePic:pic}); localStorage.setItem('hisabx_user',JSON.stringify(u)); localStorage.setItem('hisabx_authed','1'); setMsg('অ্যাকাউন্ট হয়ে গেছে ✅ ভিতরে যাচ্ছি...'); setTimeout(()=>setAuthed(true),800); }catch(e){ setMsg(e.message); } };
  const doLogin=async()=>{ try{ const saved=JSON.parse(localStorage.getItem('hisabx_user')||'null'); if(!saved) throw new Error('অ্যাকাউন্ট নাই — আগে নতুন অ্যাকাউন্ট খুলুন'); if(saved.mobile!==mobile) throw new Error('মোবাইল নম্বর মিলে নাই'); const ok=await verifyPin(saved.pin_hash,pin); if(!ok) throw new Error('PIN ভুল হয়েছে'); localStorage.setItem('hisabx_authed','1'); setMsg('লগইন হয়েছে ✅'); setTimeout(()=>setAuthed(true),500); }catch(e){ setMsg(e.message); } };
  if(authed) return null;
  const bigBtn={width:'100%',padding:16,borderRadius:16,fontSize:18,fontWeight:900,background:'linear-gradient(135deg,#16a34a,#15803d)',color:'#fff',border:'none',boxShadow:'0 6px 0 #14532d',marginTop:10};
  const inp={width:'100%',padding:14,marginBottom:10,borderRadius:12,fontSize:16,boxSizing:'border-box'};
  return (<div style={{position:'fixed',inset:0,zIndex:9999,background:'#0A1931',color:'#fff',overflowY:'auto',padding:20}}>
    <div style={{maxWidth:420,margin:'0 auto',textAlign:'center'}}>
    <div style={{fontSize:28,fontWeight:900,background:'linear-gradient(135deg,#7c3aed,#db2777,#f59e0b)',padding:'10px 18px',borderRadius:16,marginBottom:16}}>দৈনিক আমার হিসাবX</div>
    <div style={{display:'flex',gap:8,marginBottom:16}}>
      <button onClick={()=>{setMode('login');setMsg('');}} style={{flex:1,padding:12,borderRadius:12,fontWeight:800,background:mode==='login'?'#fff':'#334155',color:mode==='login'?'#000':'#fff'}}>লগইন</button>
      <button onClick={()=>{setMode('register');setMsg('');}} style={{flex:1,padding:12,borderRadius:12,fontWeight:800,background:mode==='register'?'#fff':'#334155',color:mode==='register'?'#000':'#fff'}}>নতুন অ্যাকাউন্ট</button>
    </div>
    {mode==='login' ? (<div><p style={{fontSize:16}}>আগের PIN দিয়ে ঢুকুন</p>
      <input placeholder="মোবাইল নম্বর" value={mobile} onChange={e=>setMobile(e.target.value)} style={inp} /><br/>
      <input placeholder="PIN দিন" inputMode="numeric" value={pin} onChange={e=>setPin(e.target.value)} style={inp} /><br/>
      <button onClick={doLogin} style={bigBtn}>🔓 লগইন</button>
      <p style={{fontSize:14,marginTop:12}}>PIN ভুলে গেছেন? <b>PIN Recovery</b> • ফোনে থাকলে <b>Biometric</b></p>
      <p style={{fontSize:14}}>OTP: Pending</p>
    </div>) : (<div><p style={{fontSize:16}}>১ম বার ১ বারই অ্যাকাউন্ট খুলুন</p>
      <input placeholder="মোবাইল নম্বর" value={mobile} onChange={e=>setMobile(e.target.value)} style={inp} /><br/>
      <input placeholder="আপনার নাম" value={name} onChange={e=>setName(e.target.value)} style={inp} /><br/>
      <input type="file" accept="image/*" onChange={pickPic} style={{width:'100%',marginBottom:10}} /><br/>
      {pic && <img src={pic} width="80" style={{borderRadius:8,marginBottom:10}} />}<br/>
      <input placeholder="PIN দিন (৪-৬ সংখ্যা)" inputMode="numeric" value={pin} onChange={e=>setPin(e.target.value)} style={inp} /><br/>
      <input placeholder="PIN আবার দিন" inputMode="numeric" value={cpin} onChange={e=>setCpin(e.target.value)} style={inp} /><br/>
      <button onClick={doRegister} style={bigBtn}>✅ অ্যাকাউন্ট খুলুন</button>
    </div>)}
    <p style={{color:'#fde68a',minHeight:20}}>{msg}</p></div></div>);
}

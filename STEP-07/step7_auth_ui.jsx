import { useState } from 'react';
import { registerUser, verifyPin, hashPin } from './step7_auth.js';
export default function Step7Auth(){
  const [authed,setAuthed]=useState(()=>localStorage.getItem('hisabx_authed')==='1');
  const [mode,setMode]=useState('login');
  const [mobile,setMobile]=useState(''); const [name,setName]=useState('');
  const [pin,setPin]=useState(''); const [cpin,setCpin]=useState('');
  const [pic,setPic]=useState(''); const [msg,setMsg]=useState('');
  const [showRec,setShowRec]=useState(false); const [otpSent,setOtpSent]=useState(''); const [otpIn,setOtpIn]=useState('');
  const [newPin,setNewPin]=useState(''); const [newCpin,setNewCpin]=useState(''); const [otpOk,setOtpOk]=useState(false);
  const pickPic=(e)=>{ const f=e.target.files?.[0]; if(!f) return; const r=new FileReader(); r.onload=()=>setPic(r.result); r.readAsDataURL(f); };
  const doRegister=async()=>{ try{ if(pin!==cpin) throw new Error('Confirm PIN মিলে নাই'); const u=await registerUser({mobile,name,pin,profilePic:pic}); localStorage.setItem('hisabx_user',JSON.stringify(u)); localStorage.setItem('hisabx_authed','1'); setMsg('অ্যাকাউন্ট হয়ে গেছে ✅ ভিতরে যাচ্ছি...'); setTimeout(()=>setAuthed(true),800); }catch(e){ setMsg(e.message); } };
  const doLogin=async()=>{ try{ const saved=JSON.parse(localStorage.getItem('hisabx_user')||'null'); if(!saved) throw new Error('অ্যাকাউন্ট নাই — নিচে নতুন অ্যাকাউন্ট খুলুন'); if(saved.mobile!==mobile) throw new Error('মোবাইল নম্বর মিলে নাই'); const ok=await verifyPin(saved.pin_hash,pin); if(!ok) throw new Error('PIN ভুল হয়েছে — নিচে PIN ভুলে গেছেন চাপুন'); localStorage.setItem('hisabx_authed','1'); setMsg('লগইন হয়েছে ✅'); setTimeout(()=>setAuthed(true),500); }catch(e){ setMsg(e.message); } };
  const sendOtp=()=>{ const saved=JSON.parse(localStorage.getItem('hisabx_user')||'null'); if(!saved || saved.mobile!==mobile){ setMsg('এই নম্বরে অ্যাকাউন্ট নাই'); return; } const code=String(Math.floor(100000+Math.random()*900000)); setOtpSent(code); setOtpOk(false); setMsg('OTP পাঠানো হয়েছে (Demo: '+code+' — আসল SMS পরে বসবে)'); };
  const verifyOtp=()=>{ if(otpIn===otpSent && otpSent!==''){ setOtpOk(true); setMsg('OTP মিলেছে ✅ এখন নতুন PIN বসান'); } else setMsg('OTP ভুল হয়েছে'); };
  const resetPin=async()=>{ try{ if(newPin!==newCpin) throw new Error('Confirm PIN মিলে নাই'); if(!/^[0-9]{4,6}$/.test(newPin)) throw new Error('PIN ৪-৬ সংখ্যার হবে'); const saved=JSON.parse(localStorage.getItem('hisabx_user')||'null'); saved.pin_hash=await hashPin(newPin); localStorage.setItem('hisabx_user',JSON.stringify(saved)); localStorage.setItem('hisabx_authed','1'); setMsg('নতুন PIN বসে গেছে ✅ ভিতরে যাচ্ছি...'); setTimeout(()=>setAuthed(true),800); }catch(e){ setMsg(e.message); } };
  if(authed) return null;
  const isLogin = mode==='login';
  const inp={width:'100%',padding:15,marginBottom:12,borderRadius:14,fontSize:16,boxSizing:'border-box',border:'2px solid #e2e8f0',background:'#fff',color:'#0f172a',boxShadow:'inset 0 3px 0 #cbd5e1, 0 4px 0 rgba(0,0,0,.15)',outline:'none',fontWeight:600};
  const btn3d=(bg,shadow)=>({width:'100%',padding:17,borderRadius:16,fontSize:19,fontWeight:900,color:'#fff',border:'none',cursor:'pointer',background:bg,boxShadow:`0 7px 0 ${shadow}, 0 12px 24px rgba(0,0,0,.45)`,textShadow:'0 2px 0 rgba(0,0,0,.35)',marginTop:6});
  const ghostBtn={width:'100%',padding:14,borderRadius:14,fontSize:16,fontWeight:800,background:'#fff',color:'#0f172a',border:'2px solid #e2e8f0',boxShadow:'0 5px 0 #cbd5e1',marginTop:10,cursor:'pointer'};
  if(showRec){
    return (<div style={{position:'fixed',inset:0,zIndex:9999,background:'linear-gradient(180deg,#1e1b4b,#7c3aed,#db2777)',overflowY:'auto',padding:18}}><div style={{maxWidth:430,margin:'0 auto',textAlign:'center'}}>
    <div style={{fontSize:24,fontWeight:900,color:'#fff',background:'linear-gradient(135deg,#7c3aed,#db2777,#f59e0b)',padding:'12px 18px',borderRadius:18,boxShadow:'0 7px 0 #4c1d95'}}>PIN ভুলে গেছেন?</div>
    <div style={{background:'linear-gradient(145deg,#ffffff,#dbeafe)',borderRadius:24,padding:22,marginTop:16,textAlign:'left',boxShadow:'0 10px 0 rgba(0,0,0,.3)'}}>
    <p style={{margin:'0 0 12px',color:'#475569'}}>Registered নম্বরে OTP যাবে</p>
    <input placeholder="📱 Registered মোবাইল নম্বর" value={mobile} onChange={e=>setMobile(e.target.value)} style={inp} /><br/>
    <button onClick={sendOtp} style={btn3d('linear-gradient(135deg,#0ea5e9,#0284c7)','#0c4a6e')}>📩 OTP পাঠান</button>
    {otpSent && (<div style={{marginTop:14}}><input placeholder="OTP দিন (৬ সংখ্যা)" inputMode="numeric" value={otpIn} onChange={e=>setOtpIn(e.target.value)} style={inp} /><button onClick={verifyOtp} style={btn3d('linear-gradient(135deg,#16a34a,#15803d)','#14532d')}>✅ OTP যাচাই করুন</button></div>)}
    {otpOk && (<div style={{marginTop:14}}><input placeholder="নতুন PIN দিন" inputMode="numeric" value={newPin} onChange={e=>setNewPin(e.target.value)} style={inp} /><input placeholder="নতুন PIN আবার দিন" inputMode="numeric" value={newCpin} onChange={e=>setNewCpin(e.target.value)} style={inp} /><button onClick={resetPin} style={btn3d('linear-gradient(135deg,#db2777,#ea580c)','#7f1d1d')}>🔒 নতুন PIN বসান</button></div>)}
    <button onClick={()=>{setShowRec(false);setMsg('');}} style={ghostBtn}>← লগইন-এ ফিরুন</button>
    </div><p style={{color:'#fef08a',fontWeight:700,marginTop:12}}>{msg}</p></div></div>);
  }
  return (<div style={{position:'fixed',inset:0,zIndex:9999,background:isLogin?'linear-gradient(180deg,#0f172a,#0e7490,#06b6d4)':'linear-gradient(180deg,#1e1b4b,#7c3aed,#db2777)',overflowY:'auto',padding:18}}>
    <div style={{maxWidth:430,margin:'0 auto',textAlign:'center'}}>
    <div style={{fontSize:28,fontWeight:900,color:'#fff',background:'linear-gradient(135deg,#7c3aed,#db2777,#f59e0b)',padding:'12px 18px',borderRadius:18,boxShadow:'0 7px 0 #4c1d95, 0 12px 28px rgba(0,0,0,.5)',textShadow:'0 2px 0 rgba(0,0,0,.4)',marginBottom:18}}>দৈনিক আমার হিসাবX</div>
    <div style={{background:'linear-gradient(145deg,#ffffff,#dbeafe)',borderRadius:24,padding:22,color:'#0f172a',boxShadow:'0 10px 0 rgba(0,0,0,.3), 0 20px 40px rgba(0,0,0,.5)',textAlign:'left'}}>
    {isLogin ? (<div><h3 style={{margin:'0 0 4px',fontSize:20}}>🔓 লগইন করুন</h3><p style={{margin:'0 0 14px',color:'#475569',fontSize:14}}>আগের PIN দিয়ে ঢুকুন</p>
      <input placeholder="📱 মোবাইল নম্বর" value={mobile} onChange={e=>setMobile(e.target.value)} style={inp} /><br/>
      <input placeholder="🔒 PIN দিন" inputMode="numeric" value={pin} onChange={e=>setPin(e.target.value)} style={inp} /><br/>
      <button onClick={doLogin} style={btn3d('linear-gradient(135deg,#0ea5e9,#0284c7)','#0c4a6e')}>🔓 লগইন</button>
      <button onClick={()=>{setMode('register');setMsg('');}} style={{...btn3d('linear-gradient(135deg,#db2777,#ea580c)','#7f1d1d'),marginTop:14}}>✨ নতুন অ্যাকাউন্ট খুলুন</button>
      <button onClick={()=>{setShowRec(true);setMsg('');}} style={ghostBtn}>🔑 PIN ভুলে গেছেন?</button>
      <p style={{fontSize:13,marginTop:12,textAlign:'center',color:'#334155'}}>ফোনে থাকলে Biometric • OTP: Pending (Demo)</p>
    </div>) : (<div><h3 style={{margin:'0 0 4px',fontSize:20}}>✨ নতুন অ্যাকাউন্ট খুলুন</h3><p style={{margin:'0 0 14px',color:'#475569',fontSize:14}}>১ম বার ১ বারই অ্যাকাউন্ট খুলুন</p>
      <input placeholder="📱 মোবাইল নম্বর" value={mobile} onChange={e=>setMobile(e.target.value)} style={inp} /><br/>
      <input placeholder="👤 আপনার নাম" value={name} onChange={e=>setName(e.target.value)} style={inp} /><br/>
      <label style={{display:'block',background:'linear-gradient(135deg,#f59e0b,#f97316)',color:'#fff',padding:13,borderRadius:14,fontWeight:800,textAlign:'center',boxShadow:'0 5px 0 #9a3412, 0 8px 16px rgba(0,0,0,.3)',cursor:'pointer',marginBottom:12}}>📷 ছবি বাছুন<input type="file" accept="image/*" onChange={pickPic} style={{display:'none'}} /></label>
      {pic && <div style={{textAlign:'center'}}><img src={pic} width="90" style={{borderRadius:16,border:'3px solid #fff',boxShadow:'0 6px 16px rgba(0,0,0,.3)',marginBottom:10}} /></div>}
      <input placeholder="🔒 PIN দিন (৪-৬ সংখ্যা)" inputMode="numeric" value={pin} onChange={e=>setPin(e.target.value)} style={inp} /><br/>
      <input placeholder="🔒 PIN আবার দিন" inputMode="numeric" value={cpin} onChange={e=>setCpin(e.target.value)} style={inp} /><br/>
      <button onClick={doRegister} style={btn3d('linear-gradient(135deg,#db2777,#ea580c)','#7f1d1d')}>✅ অ্যাকাউন্ট খুলুন</button>
      <button onClick={()=>{setMode('login');setMsg('');}} style={ghostBtn}>← লগইন-এ ফিরুন</button>
    </div>)}
    </div>
    <p style={{color:'#fef08a',fontWeight:700,minHeight:20,marginTop:12}}>{msg}</p></div></div>);
}

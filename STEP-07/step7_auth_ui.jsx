import { useState } from 'react';
import { registerUser } from './step7_auth.js';
export default function Step7Auth(){
  const [authed,setAuthed]=useState(()=>localStorage.getItem('hisabx_authed')==='1');
  const [mobile,setMobile]=useState(''); const [name,setName]=useState('');
  const [pin,setPin]=useState(''); const [cpin,setCpin]=useState('');
  const [pic,setPic]=useState(''); const [msg,setMsg]=useState('');
  const pickPic=(e)=>{ const f=e.target.files?.[0]; if(!f) return; const r=new FileReader(); r.onload=()=>setPic(r.result); r.readAsDataURL(f); };
  const doAuth=async()=>{ try{ if(pin!==cpin) throw new Error('Confirm PIN মিলে নাই'); const u=await registerUser({mobile,name,pin,profilePic:pic}); localStorage.setItem('hisabx_authed','1'); localStorage.setItem('hisabx_mobile',mobile); setMsg('Registration OK — Referral: '+u.referral_code+' | OTP: Pending'); setTimeout(()=>setAuthed(true),800); }catch(e){ setMsg(e.message); } };
  if(authed) return null;
  return (<div style={{position:'fixed',inset:0,zIndex:9999,background:'#0A1931',color:'#fff',overflowY:'auto',padding:20}}>
    <div style={{maxWidth:420,margin:'0 auto',textAlign:'center'}}>
    <div style={{fontSize:28,fontWeight:900,background:'linear-gradient(135deg,#7c3aed,#db2777,#f59e0b)',padding:'10px 18px',borderRadius:16,marginBottom:8}}>দৈনিক আমার হিসাবX</div>
    <h3 style={{margin:'16px 0'}}>Registration / Login</h3>
    <input placeholder="মোবাইল নম্বর" value={mobile} onChange={e=>setMobile(e.target.value)} style={{width:'100%',padding:12,marginBottom:10,borderRadius:10}} /><br/>
    <input placeholder="নাম" value={name} onChange={e=>setName(e.target.value)} style={{width:'100%',padding:12,marginBottom:10,borderRadius:10}} /><br/>
    <input type="file" accept="image/*" onChange={pickPic} style={{width:'100%',marginBottom:10}} /><br/>
    {pic && <img src={pic} width="80" style={{borderRadius:8,marginBottom:10}} />}<br/>
    <input placeholder="PIN (৪-৬ সংখ্যা)" inputMode="numeric" value={pin} onChange={e=>setPin(e.target.value)} style={{width:'100%',padding:12,marginBottom:10,borderRadius:10}} /><br/>
    <input placeholder="Confirm PIN" inputMode="numeric" value={cpin} onChange={e=>setCpin(e.target.value)} style={{width:'100%',padding:12,marginBottom:10,borderRadius:10}} /><br/>
    <button onClick={doAuth} style={{padding:'12px 20px',borderRadius:12,marginRight:8,fontWeight:800}}>Register</button>
    <button onClick={doAuth} style={{padding:'12px 20px',borderRadius:12,fontWeight:800}}>Login (Mobile + PIN)</button><br/>
    <p style={{fontSize:13,lineHeight:1.6,wordWrap:'break-word',marginTop:14}}>OTP: Pending Integration<br/>PIN ভুল হলে: PIN Recovery + Biometric (ফোনে থাকলে)</p>
    <p>{msg}</p></div></div>);
}

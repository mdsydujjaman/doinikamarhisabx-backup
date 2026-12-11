import { useState } from 'react';
import { registerUser } from './step7_auth.js';
export default function Step7Auth(){
  const [mobile,setMobile]=useState(''); const [name,setName]=useState('');
  const [pin,setPin]=useState(''); const [cpin,setCpin]=useState('');
  const [pic,setPic]=useState(''); const [msg,setMsg]=useState('');
  const pickPic=(e)=>{ const f=e.target.files?.[0]; if(!f) return; const r=new FileReader(); r.onload=()=>setPic(r.result); r.readAsDataURL(f); };
  const doReg=async()=>{ try{ if(pin!==cpin) throw new Error('Confirm PIN মিলে নাই'); const u=await registerUser({mobile,name,pin,profilePic:pic}); setMsg('Registration OK — Referral: '+u.referral_code+' | OTP: Pending'); }catch(e){ setMsg(e.message); } };
  return (<div style={{padding:16}}>
    <h3>Registration / Login</h3>
    <input placeholder="মোবাইল নম্বর" value={mobile} onChange={e=>setMobile(e.target.value)} /><br/>
    <input placeholder="নাম" value={name} onChange={e=>setName(e.target.value)} /><br/>
    <input type="file" accept="image/*" onChange={pickPic} /><br/>
    {pic && <img src={pic} width="80" style={{borderRadius:8}} />}<br/>
    <input placeholder="PIN (৪-৬ সংখ্যা)" inputMode="numeric" value={pin} onChange={e=>setPin(e.target.value)} /><br/>
    <input placeholder="Confirm PIN" inputMode="numeric" value={cpin} onChange={e=>setCpin(e.target.value)} /><br/>
    <button onClick={doReg}>Register</button> <button>Login (Mobile + PIN)</button><br/>
    <p>OTP: Pending Integration | PIN ভুল হলে: PIN Recovery + Biometric (ফোনে থাকলে)</p>
    <p>{msg}</p></div>);
}

import { useEffect, useState } from 'react';
export default function PullToLock(){
  const [pull,setPull]=useState(0);
  useEffect(()=>{
    document.documentElement.style.overscrollBehavior='none';
    document.body.style.overscrollBehavior='none';
    let startY=0, pulling=false, dy=0;
    const onStart=(e)=>{ if(window.scrollY<=5){ startY=e.touches[0].clientY; pulling=true; dy=0; } };
    const onMove=(e)=>{ if(!pulling) return; dy=e.touches[0].clientY-startY; if(dy>0){ if(e.cancelable) e.preventDefault(); setPull(Math.min(dy,120)); if(dy>100){ pulling=false; setPull(0); localStorage.removeItem('hisabx_authed'); window.location.reload(); } } };
    const onEnd=()=>{ pulling=false; setPull(0); };
    window.addEventListener('touchstart',onStart,{passive:true});
    window.addEventListener('touchmove',onMove,{passive:false});
    window.addEventListener('touchend',onEnd);
    return ()=>{ window.removeEventListener('touchstart',onStart); window.removeEventListener('touchmove',onMove); window.removeEventListener('touchend',onEnd); };
  },[]);
  if(pull<10) return null;
  return (<div style={{position:'fixed',top:0,left:0,right:0,zIndex:10000,background:'#f59e0b',color:'#000',textAlign:'center',padding:8,fontWeight:800,fontSize:13}}>{pull>90?'ছেড়ে দাও — Lock হবে 🔒':'নিচে টান দাও — Lock হবে 🔒'}</div>);
}

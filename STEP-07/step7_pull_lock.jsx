import { useEffect } from 'react';
export default function PullToLock(){
  useEffect(()=>{
    let startY=0, pulling=false;
    const onStart=(e)=>{ if(window.scrollY===0) { startY=e.touches[0].clientY; pulling=true; } };
    const onMove=(e)=>{ if(!pulling) return; const dy=e.touches[0].clientY-startY; if(dy>80){ pulling=false; localStorage.removeItem('hisabx_authed'); window.location.reload(); } };
    const onEnd=()=>{ pulling=false; };
    window.addEventListener('touchstart',onStart,{passive:true});
    window.addEventListener('touchmove',onMove,{passive:true});
    window.addEventListener('touchend',onEnd);
    return ()=>{ window.removeEventListener('touchstart',onStart); window.removeEventListener('touchmove',onMove); window.removeEventListener('touchend',onEnd); };
  },[]);
  return null;
}

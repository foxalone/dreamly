'use client';
import AdWaitBar from "@/app/components/AdWaitBar";
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { LogIn, Play, Sparkles, X } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { trackEvent } from '@/lib/analytics';
import { trackHoroscopeMoreClick } from '@/lib/trackHoroscopeMoreClick';
import { signInWithOptions } from '@/lib/auth/signInWithOptions';
import { ensureUserProfileOnSignIn } from '@/lib/auth/ensureUserProfile';
import { navigateToAd } from '@/lib/adUnlock';
import { localePath } from '@/lib/i18n/path';
import type { Locale } from '@/lib/i18n/config';
import type { Sign } from '@/lib/horoscope/model';
import type { AccessInfo } from '@/lib/horoscope/access';
import { horoscopeAccess } from '@/lib/i18n/horoscope-access';
import { horoscopeCopy } from '@/lib/i18n/horoscope';
import { actionPurchaseCopy } from '@/lib/i18n/action-purchase';
import PlansModal from '@/app/components/PlansModal';
import AnalysisExcerpt from '@/app/components/AnalysisExcerpt';
export function HoroscopeAccess({locale,sign,sessionOnly=false,preview}:{locale:Locale;sign:Sign;sessionOnly?:boolean;preview?:[string,string]}){
  const router=useRouter(),t=horoscopeAccess[locale];
  const [user,setUser]=useState<User|null|undefined>(undefined),[info,setInfo]=useState<AccessInfo|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(false),[cycle,setCycle]=useState(0);
  const [open,setOpen]=useState(false),[plansOpen,setPlansOpen]=useState(false),[purchaseFallback,setPurchaseFallback]=useState(false);
  useEffect(()=>onAuthStateChanged(auth,setUser),[]);
  useEffect(()=>{
    if(!open||plansOpen)return;
    const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape'&&!busy)setOpen(false);};
    window.addEventListener('keydown',onKey);
    return()=>window.removeEventListener('keydown',onKey);
  },[open,plansOpen,busy]);
  useEffect(()=>{
    if(user===undefined)return;
    let cancelled=false;
    void (async()=>{
      const headers:Record<string,string>={};if(user)headers.Authorization=`Bearer ${await user.getIdToken()}`;
      const response=await fetch(`/api/horoscope/access?sign=${sign}&locale=${locale}`,{headers,cache:'no-store'});
      if(!response.ok)throw new Error('Access');
      const data=await response.json() as AccessInfo;
      if(cancelled)return;
      setInfo(data);setError(false);if(data.unlocked!==sessionOnly)router.refresh();
    })().catch(()=>{if(!cancelled)setError(true);});
    return()=>{cancelled=true;};
  },[user,sign,locale,router,sessionOnly,cycle]);
  const [preparingAd,setPreparingAd]=useState(false);
  async function perform(ad:boolean,account=user){
    if(busy)return;setBusy(true);setPreparingAd(ad);setError(false);
    try{
      const headers:Record<string,string>={'Content-Type':'application/json','x-horoscope-request':'1'};
      if(account)headers.Authorization=`Bearer ${await account.getIdToken()}`;
      const response=await fetch(ad?'/api/horoscope/ad':'/api/horoscope/access',{method:'POST',headers,body:JSON.stringify({sign,locale,...(ad?{action:'start'}:{})})});
      if(!response.ok){if(response.status===402){setInfo(old=>old?{...old,freeLeft:0}:old);return;}if(response.status===409){router.refresh();return;}throw new Error('Access');}
      const result=await response.json();
      if(ad){
        const params=new URLSearchParams({kind:'horoscope',challenge:result.challenge,next:localePath(`/horoscope/${sign}`,locale),locale});
        navigateToAd(`/ad/unlock?${params}`);return;
      }
      // An unlocked sign remains available even if generation must be retried.
      await fetch('/api/horoscope/request',{method:'POST',headers,body:JSON.stringify({sign,locale})});
      setOpen(false);
      router.refresh();
    }catch{setError(true);if(ad){setPurchaseFallback(true);setPlansOpen(true);}}finally{setPreparingAd(false);setBusy(false);}
  }
  async function signIn(){
    if(busy)return;setBusy(true);setError(false);
    try{const result=await signInWithOptions();if(result)await ensureUserProfileOnSignIn(result.user);}
    catch(e){if((e as {code?:string}).code!=='auth/popup-closed-by-user')setError(true);}
    finally{setBusy(false);}
  }
  if(sessionOnly)return null;
  const guest=user==null,free=!!user&&!!info&&info.freeLeft>0;
  const message=user===undefined?t.busy:guest?t.guest:info?free?(info.tier==='paid'?t.paid:t.member):t.limit:t.busy;
  return <>
    {preview?<AnalysisExcerpt variant="horoscope" className="" text={preview.join(' ').replace(/[.!?؟。]+$/u,'')} more={t.more} morePrefix="... " moreTitle={t.modalTitle.replace('{sign}',horoscopeCopy[locale].signs[sign])} onMore={()=>{
      trackEvent('horoscope_more_click',{sign,locale});
      void trackHoroscopeMoreClick(sign);
      setOpen(true);
      if(user===null||info?.freeLeft===0) void perform(true);
    }}/> : null}
    {typeof document!=='undefined'&&open&&!plansOpen?createPortal(<div className="hc-access-overlay" role="presentation" onClick={()=>{if(!busy)setOpen(false);}}>
      <section className="hc-access-dialog" role="dialog" aria-modal="true" aria-labelledby="horoscope-access-title" dir={locale==='ar'?'rtl':undefined} onClick={event=>event.stopPropagation()} aria-busy={busy}>
        <button type="button" className="hc-access-close" aria-label={t.close} disabled={busy} onClick={()=>setOpen(false)}><X size={20} aria-hidden/></button>
        <h2 id="horoscope-access-title">{t.modalTitle.replace('{sign}',horoscopeCopy[locale].signs[sign])}</h2>
        <p>{message}</p>
        {preparingAd && <AdWaitBar label={t.busy} />}
        <div className="hc-access-choices">
          {guest?<button type="button" className="hc-button" disabled={busy||user===undefined} onClick={()=>void signIn()}><LogIn size={16} aria-hidden/>{t.signIn}</button>:null}
          <button type="button" className="hc-button hc-button-gold" disabled={busy||user===undefined||(!guest&&!info)} onClick={()=>void perform(!free)}>{free?<Sparkles size={16} aria-hidden/>:<Play size={16} aria-hidden/>}{busy?t.busy:free?t.open:t.ad}</button>
          {info?.tier!=='paid'?<button type="button" className="hc-button" disabled={busy} onClick={()=>{setPurchaseFallback(false);setPlansOpen(true);}}>{t.subscribe}</button>:null}
        </div>
        {error?<div className="hc-access-error"><p role="alert">{t.error}</p>{!info?<button type="button" className="hc-button" onClick={()=>{setError(false);setCycle(value=>value+1);}}>{t.retry}</button>:null}</div>:null}
      </section>
    </div>,document.body):null}
    {typeof document!=='undefined'&&plansOpen?createPortal(<PlansModal open onClose={()=>{setPlansOpen(false);setOpen(false);}} source="horoscope" title={t.subscribe} body={purchaseFallback?actionPurchaseCopy[locale].unavailable:t.paid} oneTime={purchaseFallback?{kind:"horoscope",sign,next:localePath(`/horoscope/${sign}`,locale)}:null}/>,document.body):null}
  </>;
}

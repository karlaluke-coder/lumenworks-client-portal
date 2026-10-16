import { useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export function AcceptInvite({session}:{session:Session|null}) {
 const [password,setPassword]=useState(''),[confirm,setConfirm]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const navigate=useNavigate();
 async function activate(e:React.FormEvent) {
  e.preventDefault();
  if(password.length<12){setMessage('Use at least 12 characters.');return;}
  if(password!==confirm){setMessage('Passwords do not match.');return;}
  setBusy(true);setMessage('');
  const {error}=await supabase!.auth.updateUser({password});
  setBusy(false);
  if(error){setMessage('Could not activate your account. Please request a new invitation or contact LumenWorks.');return;}
  navigate('/',{replace:true});
 }
 return <div className="center"><form className="panel" onSubmit={activate}>
  <p className="eyebrow">WELCOME TO LUMENWORKS</p><h1>Activate your client space</h1>
  {!session?<><p>Your invitation link is missing, invalid, or expired. Please reopen the email invitation or contact LumenWorks for help.</p><p><Link to="/login">Go to sign in</Link></p></>:
  <><p>Set a password to finish activating your client account.</p>
   <label>New password<input type="password" minLength={12} required autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)}/></label>
   <label>Confirm password<input type="password" minLength={12} required autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)}/></label>
   <button className="primary" disabled={busy}>{busy?'Activating…':'Activate my account'}</button></>}
  {message&&<p role="alert">{message}</p>}
 </form></div>;
}

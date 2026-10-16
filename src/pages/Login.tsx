import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
export function Login(){
 const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
 const [message,setMessage]=useState(''); const [busy,setBusy]=useState(false);
 async function login(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage('');
   const {error}=await supabase!.auth.signInWithPassword({email,password});
   if(error)setMessage('Unable to sign in. Check your credentials or contact LumenWorks.');setBusy(false);
 }
 return <div className="center"><form className="panel" onSubmit={login}><p className="eyebrow">LUMENWORKS CLIENT SPACE</p><h1>Your creative partnership starts here.</h1><p>Sign in using your invitation credentials.</p><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></label><p><Link to="/forgot-password">Forgot password?</Link></p><button className="primary" disabled={busy}>{busy?'Signing in…':'Sign in'}</button>{message&&<p role="alert">{message}</p>}<p className="note">Accounts are created by LumenWorks after payment confirmation. Contact your account manager if you need access.</p></form></div>
}

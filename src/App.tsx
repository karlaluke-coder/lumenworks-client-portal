import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Navigate, Route, Routes, Link, useNavigate } from 'react-router-dom';
import { configured, supabase } from './lib/supabase';
import { Login } from './pages/Login';
import { AcceptInvite } from './pages/AcceptInvite';
import { ForgotPassword, ResetPassword } from './pages/PasswordReset';
import { ClientHome } from './pages/ClientHome';
import { TeamHome } from './pages/TeamHome';
function Portal() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isTeam, setIsTeam] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);
  const [recoveryReady, setRecoveryReady] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    const client = supabase;
    const {data:{subscription}} = client.auth.onAuthStateChange((event, next) => {
      if (event === 'PASSWORD_RECOVERY') setRecoveryReady(true);
      setSession(next);
      if (event === 'INITIAL_SESSION') setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!supabase || !session) { setIsTeam(false); setCheckingRole(false); return; }
    let active = true;
    setCheckingRole(true);
    supabase.from('portal_staff').select('user_id').eq('user_id', session.user.id).maybeSingle()
      .then(({data,error}) => { if (active) {setIsTeam(Boolean(data) && !error);setCheckingRole(false);} });
    return () => { active = false; };
  }, [session]);
  if (!configured) return <div className="center"><div className="panel"><h1>Portal foundation ready</h1><p>Configure the Supabase environment variables to enable secure sign-in. No demo client data is connected.</p></div></div>;
  if (loading) return <div className="center">Loading your secure workspace…</div>;
  if (window.location.pathname === '/accept-invite') return <AcceptInvite session={session} />;
  if (window.location.pathname === '/reset-password') return <ResetPassword recoveryReady={recoveryReady} />;
  if (checkingRole) return <div className="center">Loading your secure workspace…</div>;
  if (!session) return <Routes><Route path="/forgot-password" element={<ForgotPassword/>}/><Route path="*" element={<Login/>}/></Routes>;
  return <div className="app"><header><Link className="logo" to="/">lumenworks <span>/ client space</span></Link><button onClick={async()=>{await supabase?.auth.signOut();navigate('/login');}}>Sign out</button></header><main><Routes><Route path="/" element={isTeam?<TeamHome/>:<ClientHome userId={session.user.id}/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main></div>;
}
export default function App(){return <Portal/>;}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage('');
    const { error } = await supabase!.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: window.location.origin + '/reset-password',
    });
    setBusy(false);
    setMessage(error ? 'Could not send the email. Please try again shortly.' : 'If this email has a portal account, a password reset link will arrive shortly. Check your inbox and spam folder.');
  }
  return <div className="center"><form className="panel" onSubmit={submit}>
    <p className="eyebrow">LUMENWORKS CLIENT SPACE</p><h1>Reset your password</h1>
    <p>Enter the email address associated with your portal invitation.</p>
    <label>Email<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>
    <button className="primary" disabled={busy}>{busy?'Sending…':'Send reset link'}</button>
    {message && <p role="status">{message}</p>}
    <p><Link to="/login">Back to sign in</Link></p>
  </form></div>;
}

export function ResetPassword({ recoveryReady }: { recoveryReady: boolean }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 12) { setMessage('Choose a password with at least 12 characters.'); return; }
    if (password !== confirm) { setMessage('The passwords do not match.'); return; }
    setBusy(true); setMessage('');
    const { error } = await supabase!.auth.updateUser({ password });
    setBusy(false);
    if (error) { setMessage('The reset link may have expired. Request a new link and try again.'); return; }
    await supabase!.auth.signOut();
    navigate('/login', { replace: true });
  }
  return <div className="center"><form className="panel" onSubmit={submit}>
    <p className="eyebrow">LUMENWORKS CLIENT SPACE</p><h1>Choose a new password</h1>
    {!recoveryReady ? <><p>This page requires a valid password recovery link. Open the link in your email, or request a new one.</p><p><Link to="/forgot-password">Request a reset link</Link></p></> :
    <><p>Use at least 12 characters for your new password.</p>
      <label>New password<input type="password" required minLength={12} autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)}/></label>
      <label>Confirm password<input type="password" required minLength={12} autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)}/></label>
      <button className="primary" disabled={busy}>{busy?'Saving…':'Set new password'}</button></>}
    {message && <p role="alert">{message}</p>}
  </form></div>;
}

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';

export default function ForgotPassword() {
  const [email,setEmail]=useState('');
  const [error,setError]=useState('');
  const [sent,setSent]=useState(false);
  const submit=e=>{e.preventDefault();if(!email||!email.includes('@')){setError('Please enter a valid email address.');return}setError('');setSent(true)};
  return <AuthLayout><div className="auth-form-wrap recovery-wrap"><Link className="back-link" to="/login"><ArrowLeft size={14}/> Back to sign in</Link><h1>Forgot your password?</h1><p className="auth-intro">No worries. We&apos;ll send you a secure link to get you back to growing.</p>{sent?<div className="recovery-success"><strong>Recovery request simulated</strong><p>This is a frontend demo. No real email was sent.</p></div>:<form className="auth-form" onSubmit={submit}><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>{error&&<p className="auth-error">{error}</p>}<button className="auth-submit" type="submit">Send reset link <span>→</span></button></form>}<small className="recovery-note">The link will expire in 30 minutes.</small><div className="auth-tip recovery-help"><strong>Can&apos;t access your email?</strong><span>Our team can help you recover your account.</span><a href="#support">Contact support <b>→</b></a></div></div></AuthLayout>;
}

import { useState } from 'react';
import { Eye,EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';

export default function SignIn() {
  const [show,setShow]=useState(false);
  const [remember,setRemember]=useState(false);
  const [error,setError]=useState('');
  const submit=e=>{e.preventDefault();const data=new FormData(e.currentTarget);if(!data.get('email')||!data.get('password')){setError('Please enter your email and password.');return}setError('');};
  return <AuthLayout><div className="auth-form-wrap"><h1>Welcome back.</h1><p className="auth-intro">Sign in to your next fresh connection.</p><form className="auth-form" onSubmit={submit}><label>Email or phone number<input name="email" type="text" placeholder="you@example.com"/></label><label>Password<div className="password-field"><input name="password" type={show?'text':'password'} placeholder="Enter your password"/><button type="button" onClick={()=>setShow(!show)} aria-label={show?'Hide password':'Show password'}>{show?<EyeOff size={16}/>:<Eye size={16}/>}</button></div></label><div className="auth-options"><label><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} /> Keep me signed in</label><Link to="/forgot-password">Forgot password?</Link></div>{error&&<p className="auth-error">{error}</p>}<button className="auth-submit" type="submit">Sign in <span>→</span></button></form><p className="auth-switch">New to AgriConnect? <Link to="/register">Create an account</Link></p><div className="auth-tip"><strong>Your farm. Your business. Your privacy.</strong><span>We never share your contact details without permission.</span></div></div></AuthLayout>;
}

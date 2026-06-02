// Lexis Loft Library — Auth Screens
const { useState, useEffect } = React;
const { C, LLBtn, LLInput, LLDivider, IcBack, IcCheck } = window;

// ─── Splash ──────────────────────────────────────────────────
const SplashScreen = ({ navigate }) => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setProgress(55),  350);
    const t2 = setTimeout(() => setProgress(100), 1400);
    const t3 = setTimeout(() => navigate('onboarding'), 2200);
    return () => [t1,t2,t3].forEach(clearTimeout);
  }, []);
  return (
    <div style={{width:"100%",height:"100%",background:"linear-gradient(160deg,#0F1B30 0%,#1A2B4A 55%,#243B5A 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",width:320,height:320,borderRadius:"50%",background:C.gold,opacity:.05,top:-100,right:-80}}/>
      <div style={{position:"absolute",width:200,height:200,borderRadius:"50%",background:"#7BA7D4",opacity:.06,bottom:-60,left:-40}}/>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:18,marginBottom:64}}>
        <div style={{width:84,height:84,borderRadius:24,background:"linear-gradient(145deg,#C4963A,#A07828)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 32px rgba(196,150,58,0.45)"}}>
          <svg width={46} height={46} viewBox="0 0 46 46" fill="none">
            <rect x="6"  y="5" width="13" height="36" rx="2" fill="white"/>
            <rect x="21" y="5" width="13" height="36" rx="2" fill="white" opacity=".6"/>
            <rect x="8"  y="12" width="9" height="1.5" fill="rgba(0,0,0,0.12)"/>
            <rect x="8"  y="18" width="7" height="1.5" fill="rgba(0,0,0,0.12)"/>
          </svg>
        </div>
        <div style={{textAlign:"center"}}>
          <div style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:30,fontWeight:700,color:"white",letterSpacing:"-0.5px"}}>Lexis Loft</div>
          <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"rgba(255,255,255,0.5)",letterSpacing:"0.18em",textTransform:"uppercase",marginTop:5}}>Library</div>
        </div>
      </div>
      <div style={{width:120,height:2,background:"rgba(255,255,255,0.12)",borderRadius:2,overflow:"hidden"}}>
        <div style={{height:"100%",background:C.gold,borderRadius:2,width:`${progress}%`,transition:"width 0.9s ease"}}/>
      </div>
    </div>
  );
};

// ─── Onboarding slides data ───────────────────────────────────
const SLIDES = [
  {
    title:"Browse 65,000+ Books",
    sub:"Discover novels, non-fiction, memoirs, and more — all in one beautifully organised library.",
    illustration:(
      <svg width={240} height={190} viewBox="0 0 240 190" fill="none">
        <rect x="20" y="40" width="38" height="120" rx="5" fill="#2C4A7B"/><rect x="22" y="42" width="34" height="116" rx="3" fill="none" stroke="#7BA7D4" strokeWidth="1" opacity=".4"/>
        <rect x="70" y="20" width="38" height="145" rx="5" fill="#3A4A2A"/><rect x="72" y="22" width="34" height="141" rx="3" fill="none" stroke="#BACA8A" strokeWidth="1" opacity=".4"/>
        <rect x="120" y="30" width="38" height="135" rx="5" fill="#4A1A2A"/><rect x="122" y="32" width="34" height="131" rx="3" fill="none" stroke="#C47A8A" strokeWidth="1" opacity=".4"/>
        <rect x="170" y="50" width="32" height="115" rx="5" fill="#1A1A1A"/><rect x="172" y="52" width="28" height="111" rx="3" fill="none" stroke="#C4963A" strokeWidth="1" opacity=".4"/>
        <circle cx="155" cy="155" r="22" fill="#C4963A" opacity=".15"/>
        <circle cx="155" cy="155" r="14" fill="#C4963A" opacity=".22"/>
        <path d="M148 155l4.5 4.5 9-10" stroke="#C4963A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title:"Borrow & Manage Digitally",
    sub:"Borrow digital books, track due dates, place holds, and renew loans — all from your phone.",
    illustration:(
      <svg width={210} height={190} viewBox="0 0 210 190" fill="none">
        <rect x="55" y="8" width="100" height="165" rx="16" fill="#F5F0E8"/>
        <rect x="57" y="10" width="96" height="161" rx="15" fill="none" stroke="#EDE8E0" strokeWidth="1"/>
        <rect x="73" y="28" width="64" height="92" rx="5" fill="#2C4A7B"/>
        <rect x="75" y="30" width="60" height="88" rx="4" fill="none" stroke="#7BA7D4" strokeWidth=".8" opacity=".4"/>
        <rect x="80" y="44" width="30" height="1.5" fill="rgba(255,255,255,0.6)"/>
        <rect x="80" y="51" width="22" height="1" fill="rgba(255,255,255,0.4)"/>
        <rect x="66" y="130" width="78" height="28" rx="8" fill="#1A2B4A"/>
        <rect x="76" y="141" width="58" height="1.5" fill="rgba(255,255,255,0.6)" rx="1"/>
        <rect x="78" y="18" width="54" height="6" rx="3" fill="#D0C8B8"/>
        <circle cx="105" cy="182" r="5" fill="#EDE8E0"/>
      </svg>
    ),
  },
  {
    title:"Buy Books Securely",
    sub:"Purchase titles with one tap using Stripe. Your payments are always safe and encrypted.",
    illustration:(
      <svg width={210} height={190} viewBox="0 0 210 190" fill="none">
        <rect x="25" y="65" width="160" height="95" rx="14" fill="#1A2B4A"/>
        <rect x="25" y="65" width="160" height="44" rx="14" fill="#243B5A"/>
        <rect x="38" y="79" width="32" height="18" rx="5" fill="#C4963A" opacity=".8"/>
        <circle cx="173" cy="88" r="11" fill="#EA580C" opacity=".5"/>
        <circle cx="167" cy="88" r="11" fill="#EAB308" opacity=".8"/>
        <rect x="38" y="120" width="55" height="3" rx="1.5" fill="rgba(255,255,255,0.28)"/>
        <rect x="110" y="120" width="55" height="3" rx="1.5" fill="rgba(255,255,255,0.28)"/>
        <rect x="38" y="130" width="134" height="18" rx="8" fill="rgba(196,150,58,0.85)"/>
        <rect x="68" y="136" width="74" height="2" rx="1" fill="rgba(255,255,255,0.7)"/>
        <circle cx="105" cy="44" r="22" fill="#E8F5EE" stroke="#2D8B5E" strokeWidth="2"/>
        <path d="M95 44l7 7 14-14" stroke="#2D8B5E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title:"Stay Updated Always",
    sub:"Get reminders for due dates, new arrivals, order updates, and exclusive promotions.",
    illustration:(
      <svg width={210} height={190} viewBox="0 0 210 190" fill="none">
        <path d="M105 28c-22 0-40 18-40 40v32l-12 14v6h104v-6l-12-14V68c0-22-18-40-40-40z" fill="#1A2B4A"/>
        <path d="M93 130a12 12 0 0024 0H93z" fill="#1A2B4A"/>
        <circle cx="105" cy="26" r="6" fill="#EDE8E0" stroke="#1A2B4A" strokeWidth="2"/>
        <rect x="65" y="32" width="16" height="16" rx="8" fill="#DC2626"/>
        <rect x="69" y="37" width="8" height="2" rx="1" fill="white"/>
        <rect x="69" y="41" width="8" height="2" rx="1" fill="white"/>
        <rect x="140" y="52" width="52" height="38" rx="10" fill="#F5F0E8" stroke="#EDE8E0" strokeWidth="1"/>
        <rect x="148" y="62" width="36" height="2.5" rx="1.25" fill="#1A2B4A" opacity=".45"/>
        <rect x="148" y="68" width="28" height="2" rx="1" fill="#1A2B4A" opacity=".28"/>
        <rect x="148" y="74" width="32" height="2" rx="1" fill="#C4963A" opacity=".5"/>
        <rect x="8" y="105" width="64" height="42" rx="10" fill="#F5F0E8" stroke="#EDE8E0" strokeWidth="1"/>
        <rect x="16" y="114" width="48" height="2.5" rx="1.25" fill="#1A2B4A" opacity=".45"/>
        <rect x="16" y="120" width="38" height="2" rx="1" fill="#1A2B4A" opacity=".28"/>
        <rect x="16" y="127" width="30" height="8" rx="4" fill="#C4963A" opacity=".65"/>
      </svg>
    ),
  },
];

// ─── Onboarding ──────────────────────────────────────────────
const OnboardingScreen = ({ navigate }) => {
  const [step, setStep] = useState(0);
  const slide = SLIDES[step];
  const isLast = step === SLIDES.length - 1;
  return (
    <div style={{width:"100%",height:"100%",background:C.cream,display:"flex",flexDirection:"column"}}>
      <div style={{display:"flex",justifyContent:"flex-end",padding:"16px 20px 0"}}>
        <button onClick={()=>navigate('login')} style={{background:"none",border:"none",cursor:"pointer",color:C.gray,fontSize:14,fontFamily:"'DM Sans',sans-serif",fontWeight:500}}>Skip</button>
      </div>
      <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"16px 0"}}>
        {slide.illustration}
      </div>
      <div style={{padding:"0 32px 44px",display:"flex",flexDirection:"column",gap:12}}>
        <div style={{display:"flex",gap:6,justifyContent:"center",marginBottom:4}}>
          {SLIDES.map((_,i)=>(
            <div key={i} onClick={()=>setStep(i)} style={{height:6,width:i===step?26:6,borderRadius:3,background:i===step?C.navy:C.grayLight,cursor:"pointer",transition:"all 0.25s"}}/>
          ))}
        </div>
        <div style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:26,fontWeight:700,color:C.navy,lineHeight:1.2,textAlign:"center"}}>{slide.title}</div>
        <div style={{fontSize:15,color:C.gray,lineHeight:1.65,textAlign:"center",marginBottom:10}}>{slide.sub}</div>
        <button onClick={()=>isLast?navigate('login'):setStep(s=>s+1)} style={{width:"100%",padding:"16px",background:C.navy,color:"white",border:"none",borderRadius:16,fontSize:16,fontFamily:"'DM Sans',sans-serif",fontWeight:600,cursor:"pointer"}}>
          {isLast?"Get Started":"Next"}
        </button>
      </div>
    </div>
  );
};

// ─── Login ───────────────────────────────────────────────────
const LoginScreen = ({ navigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleLogin = () => { setLoading(true); setTimeout(()=>navigate('home'), 1100); };
  return (
    <div style={{width:"100%",minHeight:"100%",background:C.cream,display:"flex",flexDirection:"column"}}>
      <div style={{background:"linear-gradient(160deg,#0F1B30,#1A2B4A)",padding:"40px 32px 36px",textAlign:"center"}}>
        <div style={{width:54,height:54,borderRadius:15,background:C.gold,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px",boxShadow:"0 6px 20px rgba(196,150,58,0.4)"}}>
          <svg width={30} height={30} viewBox="0 0 30 30" fill="none"><rect x="3" y="4" width="9" height="22" rx="1.5" fill="white"/><rect x="14" y="4" width="9" height="22" rx="1.5" fill="white" opacity=".6"/></svg>
        </div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"white",marginBottom:5}}>Welcome back</div>
        <div style={{fontSize:14,color:"rgba(255,255,255,0.5)"}}>Sign in to your library account</div>
      </div>
      <div style={{flex:1,padding:"32px 24px 24px"}}>
        <LLInput label="Email address" value={email} onChange={setEmail} placeholder="you@example.com" type="email"/>
        <LLInput label="Password" value={password} onChange={setPassword} placeholder="••••••••" type={showPw?"text":"password"}
          rightEl={<button onClick={()=>setShowPw(v=>!v)} style={{background:"none",border:"none",cursor:"pointer",color:C.gray,fontSize:12,fontFamily:"'DM Sans',sans-serif"}}>{showPw?"Hide":"Show"}</button>}
        />
        <div style={{textAlign:"right",marginTop:-8,marginBottom:20}}>
          <button onClick={()=>navigate('forgotPassword')} style={{background:"none",border:"none",cursor:"pointer",color:C.gold,fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>Forgot password?</button>
        </div>
        <button onClick={handleLogin} disabled={loading} style={{width:"100%",padding:"15px",background:loading?"#8A9BB8":C.navy,color:"white",border:"none",borderRadius:14,fontSize:16,fontFamily:"'DM Sans',sans-serif",fontWeight:600,cursor:"pointer",marginBottom:20}}>
          {loading?"Signing in…":"Sign In"}
        </button>
        <LLDivider label="or continue with"/>
        <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:16}}>
          {[{name:"Google",dot:"#4285F4"},{name:"Facebook",dot:"#1877F2"}].map(({name,dot})=>(
            <button key={name} onClick={()=>navigate('home')} style={{width:"100%",padding:"13px",background:C.white,border:`1.5px solid ${C.creamBorder}`,borderRadius:14,fontSize:15,fontFamily:"'DM Sans',sans-serif",fontWeight:500,cursor:"pointer",color:C.navy,display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>
              <span style={{width:8,height:8,borderRadius:"50%",background:dot}}/>Continue with {name}
            </button>
          ))}
        </div>
        <div style={{textAlign:"center",marginTop:28,fontSize:14,color:C.gray}}>
          Don't have an account?{" "}
          <button onClick={()=>navigate('register')} style={{background:"none",border:"none",cursor:"pointer",color:C.gold,fontWeight:600,fontSize:14,fontFamily:"'DM Sans',sans-serif"}}>Create one</button>
        </div>
      </div>
    </div>
  );
};

// ─── Register ────────────────────────────────────────────────
const RegisterScreen = ({ navigate }) => {
  const [form, setForm] = useState({name:"",email:"",password:"",confirm:""});
  const [success, setSuccess] = useState(false);
  const set = k => v => setForm(f=>({...f,[k]:v}));
  if (success) return (
    <div style={{width:"100%",height:"100%",background:C.cream,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40,textAlign:"center"}}>
      <div style={{width:72,height:72,borderRadius:36,background:C.greenBg,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:24}}><IcCheck c={C.green} s={36}/></div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:C.navy,marginBottom:10}}>Account Created!</div>
      <div style={{fontSize:15,color:C.gray,lineHeight:1.65,marginBottom:32}}>We've sent a verification link to <strong style={{color:C.navy}}>{form.email}</strong>. Please check your inbox.</div>
      <LLBtn label="Continue to Sign In" onPress={()=>navigate('login')}/>
    </div>
  );
  return (
    <div style={{width:"100%",minHeight:"100%",background:C.cream}}>
      <div style={{display:"flex",alignItems:"center",padding:"16px 20px",borderBottom:`1px solid ${C.creamBorder}`,background:C.white}}>
        <button onClick={()=>navigate('login')} style={{background:"none",border:"none",cursor:"pointer",marginRight:6,display:"flex"}}><IcBack/></button>
        <span style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:C.navy}}>Create Account</span>
      </div>
      <div style={{padding:"28px 24px"}}>
        <LLInput label="Full name"         value={form.name}     onChange={set('name')}     placeholder="Sarah Johnson"/>
        <LLInput label="Email address"     value={form.email}    onChange={set('email')}    placeholder="you@example.com" type="email"/>
        <LLInput label="Password"          value={form.password} onChange={set('password')} placeholder="Min. 8 characters" type="password"/>
        <LLInput label="Confirm password"  value={form.confirm}  onChange={set('confirm')}  placeholder="Re-enter your password" type="password"/>
        <div style={{padding:"4px 0 20px",fontSize:12,color:C.gray,lineHeight:1.55}}>
          By creating an account you agree to our{" "}
          <span style={{color:C.gold,fontWeight:600}}>Terms of Service</span>{" "}and{" "}
          <span style={{color:C.gold,fontWeight:600}}>Privacy Policy</span>.
        </div>
        <LLBtn label="Create Account" onPress={()=>setSuccess(true)}/>
        <div style={{textAlign:"center",marginTop:20,fontSize:14,color:C.gray}}>
          Already have an account?{" "}
          <button onClick={()=>navigate('login')} style={{background:"none",border:"none",cursor:"pointer",color:C.gold,fontWeight:600,fontSize:14,fontFamily:"'DM Sans',sans-serif"}}>Sign in</button>
        </div>
      </div>
    </div>
  );
};

// ─── Forgot Password ─────────────────────────────────────────
const ForgotPasswordScreen = ({ navigate }) => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  if (sent) return (
    <div style={{width:"100%",height:"100%",background:C.cream,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40,textAlign:"center"}}>
      <div style={{width:72,height:72,borderRadius:36,background:"#EFF6FF",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:24}}>
        <svg width={36} height={36} viewBox="0 0 36 36" fill="none"><path d="M6 12l12 9 12-9M6 12h24v18H6z" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:C.navy,marginBottom:10}}>Check Your Email</div>
      <div style={{fontSize:15,color:C.gray,lineHeight:1.65,marginBottom:32}}>Password reset instructions have been sent to <strong style={{color:C.navy}}>{email}</strong>.</div>
      <LLBtn label="Back to Sign In" onPress={()=>navigate('login')}/>
    </div>
  );
  return (
    <div style={{width:"100%",minHeight:"100%",background:C.cream}}>
      <div style={{display:"flex",alignItems:"center",padding:"16px 20px",borderBottom:`1px solid ${C.creamBorder}`,background:C.white}}>
        <button onClick={()=>navigate('login')} style={{background:"none",border:"none",cursor:"pointer",marginRight:6,display:"flex"}}><IcBack/></button>
        <span style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:C.navy}}>Reset Password</span>
      </div>
      <div style={{padding:"28px 24px"}}>
        <div style={{fontSize:15,color:C.gray,lineHeight:1.65,marginBottom:28}}>Enter the email address associated with your Lexis Loft account and we'll send you a reset link.</div>
        <LLInput label="Email address" value={email} onChange={setEmail} placeholder="you@example.com" type="email"/>
        <div style={{marginTop:8}}><LLBtn label="Send Reset Link" onPress={()=>email&&setSent(true)} disabled={!email}/></div>
      </div>
    </div>
  );
};

Object.assign(window,{SplashScreen,OnboardingScreen,LoginScreen,RegisterScreen,ForgotPasswordScreen});

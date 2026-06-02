// Lexis Loft Library — Account, Settings, Scanner, Help, Order History
const { useState, useEffect, useRef } = React;
const {
  C, BOOKS, INITIAL_PURCHASE_HISTORY, FAQS,
  LLStatusBar, LLBottomNav, LLNavBar, LLBookCover,
  LLBtn, LLInput, LLEmptyState,
  IcPerson, IcSettings, IcHelp, IcLogout, IcChevR, IcCheck, IcBook, IcBell, IcClose
} = window;

// ─── Account ──────────────────────────────────────────────────
const AccountScreen = ({ navigate, loans, holds }) => {
  const stats = [
    {label:"Books Borrowed", value:(loans||[]).length+8},
    {label:"Active Loans",   value:(loans||[]).length},
    {label:"Holds",          value:(holds||[]).length},
    {label:"Books Bought",   value:3},
  ];
  const menuItems = [
    {icon:"📋", label:"Order History",    sub:"View past purchases",        action:"orderHistory"},
    {icon:"🔔", label:"Notifications",    sub:"Manage alerts",              action:"notifications"},
    {icon:"⚙️", label:"Settings",         sub:"Preferences & account",     action:"settings"},
    {icon:"❓", label:"Help & Support",   sub:"FAQs and contact us",       action:"help"},
    {icon:"📄", label:"Terms of Service", sub:"Legal information",          action:"terms"},
    {icon:"🔒", label:"Privacy Policy",   sub:"How we use your data",      action:"privacy"},
  ];
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <div style={{flex:1,overflowY:"auto"}}>
          {/* Profile header */}
          <div style={{background:"linear-gradient(160deg,#0F1B30,#1A2B4A)",padding:"28px 24px 32px",textAlign:"center"}}>
            <div style={{width:80,height:80,borderRadius:40,background:C.gold,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px",boxShadow:"0 4px 20px rgba(196,150,58,0.35)"}}>
              <span style={{fontSize:32,fontFamily:"'Playfair Display',serif",fontWeight:700,color:"white"}}>S</span>
            </div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"white",marginBottom:4}}>Sarah Johnson</div>
            <div style={{fontSize:14,color:"rgba(255,255,255,0.55)",marginBottom:16}}>sarah@example.com</div>
            <span style={{background:"rgba(196,150,58,0.25)",color:C.gold,borderRadius:100,padding:"6px 18px",fontSize:12,fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>Premium Member</span>
          </div>

          {/* Stats */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:0,background:C.white,borderBottom:`1px solid ${C.creamBorder}`}}>
            {stats.map(({label,value},i)=>(
              <div key={label} style={{padding:"16px 8px",textAlign:"center",borderRight:i<3?`1px solid ${C.creamBorder}`:"none"}}>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:C.navy}}>{value}</div>
                <div style={{fontSize:10,color:C.grayLight,fontFamily:"'DM Sans',sans-serif",lineHeight:1.3,marginTop:3}}>{label}</div>
              </div>
            ))}
          </div>

          {/* Edit profile */}
          <div style={{padding:"12px 16px",background:C.white,borderBottom:`1px solid ${C.creamBorder}`}}>
            <button onClick={()=>navigate('editProfile')} style={{width:"100%",padding:"11px",background:"#F5F0E8",border:"none",borderRadius:12,fontSize:14,fontFamily:"'DM Sans',sans-serif",fontWeight:600,color:C.navy,cursor:"pointer"}}>
              Edit Profile
            </button>
          </div>

          {/* Menu */}
          <div style={{marginTop:12,background:C.white}}>
            {menuItems.map(({icon,label,sub,action},i)=>(
              <button key={label} onClick={()=>navigate(action)} style={{width:"100%",display:"flex",alignItems:"center",gap:14,padding:"15px 20px",background:"none",border:"none",borderBottom:`1px solid ${C.creamBorder}`,cursor:"pointer",textAlign:"left"}}>
                <div style={{width:40,height:40,borderRadius:12,background:C.creamMid,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{icon}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:600,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>{label}</div>
                  <div style={{fontSize:12,color:C.gray}}>{sub}</div>
                </div>
                <IcChevR/>
              </button>
            ))}
          </div>

          {/* Logout */}
          <div style={{padding:"16px"}}>
            <button onClick={()=>navigate('login')} style={{width:"100%",padding:"14px",background:"#FEF2F2",border:"1.5px solid #FECACA",borderRadius:14,fontSize:15,fontFamily:"'DM Sans',sans-serif",fontWeight:600,color:C.red,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
              <IcLogout/> Sign Out
            </button>
          </div>
          <div style={{textAlign:"center",padding:"0 20px 20px",fontSize:12,color:C.grayLight}}>Lexis Loft Library v2.4.1 · © 2024</div>
          <div style={{height:100}}/>
        </div>
      </div>
      <LLBottomNav activeTab="account" navigate={navigate}/>
    </div>
  );
};

// ─── Edit Profile ─────────────────────────────────────────────
const EditProfileScreen = ({ navigate }) => {
  const [form, setForm] = useState({name:"Sarah Johnson",email:"sarah@example.com",phone:"+44 7911 123456"});
  const [saved, setSaved] = useState(false);
  const set = k => v => setForm(f=>({...f,[k]:v}));
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <LLNavBar title="Edit Profile" onBack={()=>navigate('account')}/>
        <div style={{flex:1,overflowY:"auto",padding:"24px"}}>
          {saved&&<div style={{background:C.greenBg,borderRadius:12,padding:"12px 16px",marginBottom:20,display:"flex",gap:10,alignItems:"center"}}><IcCheck c={C.green} s={18}/><span style={{fontSize:13,fontWeight:600,color:C.green}}>Profile updated successfully</span></div>}
          <div style={{display:"flex",justifyContent:"center",marginBottom:28}}>
            <div style={{position:"relative"}}>
              <div style={{width:80,height:80,borderRadius:40,background:C.gold,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{fontSize:32,fontFamily:"'Playfair Display',serif",fontWeight:700,color:"white"}}>S</span>
              </div>
              <button style={{position:"absolute",bottom:0,right:0,width:28,height:28,borderRadius:14,background:C.navy,border:"2px solid white",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                <span style={{color:"white",fontSize:14}}>✎</span>
              </button>
            </div>
          </div>
          <LLInput label="Full name"     value={form.name}  onChange={set('name')}  placeholder="Your full name"/>
          <LLInput label="Email address" value={form.email} onChange={set('email')} placeholder="you@example.com" type="email"/>
          <LLInput label="Phone number"  value={form.phone} onChange={set('phone')} placeholder="+44 7911 000000"/>
          <div style={{marginTop:8}}><LLBtn label="Save Changes" onPress={()=>setSaved(true)}/></div>
          <div style={{marginTop:12}}><LLBtn label="Change Password" onPress={()=>navigate('forgotPassword')} variant="outline"/></div>
        </div>
      </div>
    </div>
  );
};

// ─── Order History ────────────────────────────────────────────
const OrderHistoryScreen = ({ navigate }) => {
  const orders = INITIAL_PURCHASE_HISTORY;
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <LLNavBar title="Order History" onBack={()=>navigate('account')}/>
        <div style={{flex:1,overflowY:"auto"}}>
          {orders.length===0
            ? <LLEmptyState icon={<IcBook c={C.grayLight} s={32}/>} title="No purchases yet" body="Books you buy will appear here." cta="Browse Books" onCta={()=>navigate('home')}/>
            : orders.map(order=>(
              <div key={order.orderId} style={{margin:"12px 16px",background:C.white,borderRadius:20,padding:"16px",boxShadow:"0 2px 10px rgba(26,43,74,0.06)"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
                  <div>
                    <div style={{fontSize:13,fontWeight:700,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>{order.orderId}</div>
                    <div style={{fontSize:12,color:C.gray,marginTop:2}}>{order.date}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:15,fontWeight:700,color:C.navy}}>${order.total.toFixed(2)}</div>
                    <div style={{fontSize:11,fontWeight:600,color:C.green,marginTop:2}}>✓ Completed</div>
                  </div>
                </div>
                <div style={{display:"flex",gap:10}}>
                  {order.items.map(item=>{const b=BOOKS.find(x=>x.id===item.bookId);return b?<LLBookCover key={item.bookId} book={b} width={48} height={70}/>:null;})}
                </div>
                <button onClick={()=>navigate('orderDetail',{order})} style={{width:"100%",marginTop:12,padding:"9px",background:"#F5F0E8",border:"none",borderRadius:10,fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:600,color:C.navy,cursor:"pointer"}}>View Details</button>
              </div>
            ))
          }
          <div style={{height:40}}/>
        </div>
      </div>
    </div>
  );
};

// ─── Settings ─────────────────────────────────────────────────
const SettingsScreen = ({ navigate }) => {
  const [notif, setNotif] = useState({push:true,email:true,dues:true,arrivals:true,promos:false});
  const [prefs, setPrefs] = useState({offlineMode:false,largeText:false,autoRenew:true});
  const toggle = (obj,set,key)=>()=>set(prev=>({...prev,[key]:!prev[key]}));
  const ToggleRow = ({label,sub,value,onToggle})=>(
    <div onClick={onToggle} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 20px",borderBottom:`1px solid ${C.creamBorder}`,cursor:"pointer"}}>
      <div><div style={{fontSize:14,fontWeight:500,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>{label}</div>{sub&&<div style={{fontSize:12,color:C.gray,marginTop:2}}>{sub}</div>}</div>
      <div style={{width:44,height:26,borderRadius:13,background:value?C.navy:C.creamBorder,position:"relative",transition:"background 0.2s",flexShrink:0}}>
        <div style={{position:"absolute",top:3,left:value?20:3,width:20,height:20,borderRadius:10,background:"white",transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.18)"}}/>
      </div>
    </div>
  );
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <LLNavBar title="Settings" onBack={()=>navigate('account')}/>
        <div style={{flex:1,overflowY:"auto"}}>
          <div style={{padding:"16px 20px 8px",fontSize:12,fontWeight:600,color:C.grayLight,textTransform:"uppercase",letterSpacing:"0.08em",fontFamily:"'DM Sans',sans-serif"}}>Notifications</div>
          <div style={{background:C.white}}>
            <ToggleRow label="Push notifications" sub="Alerts on your device" value={notif.push} onToggle={toggle(notif,setNotif,"push")}/>
            <ToggleRow label="Email notifications" sub="Updates to your inbox" value={notif.email} onToggle={toggle(notif,setNotif,"email")}/>
            <ToggleRow label="Due date reminders" value={notif.dues} onToggle={toggle(notif,setNotif,"dues")}/>
            <ToggleRow label="New arrivals" value={notif.arrivals} onToggle={toggle(notif,setNotif,"arrivals")}/>
            <ToggleRow label="Promotions & offers" value={notif.promos} onToggle={toggle(notif,setNotif,"promos")}/>
          </div>
          <div style={{padding:"16px 20px 8px",fontSize:12,fontWeight:600,color:C.grayLight,textTransform:"uppercase",letterSpacing:"0.08em",fontFamily:"'DM Sans',sans-serif"}}>Preferences</div>
          <div style={{background:C.white}}>
            <ToggleRow label="Offline mode" sub="Save recent books for offline" value={prefs.offlineMode} onToggle={toggle(prefs,setPrefs,"offlineMode")}/>
            <ToggleRow label="Larger text" sub="Increase font size in lists" value={prefs.largeText} onToggle={toggle(prefs,setPrefs,"largeText")}/>
            <ToggleRow label="Auto-renew loans" sub="Renew automatically when possible" value={prefs.autoRenew} onToggle={toggle(prefs,setPrefs,"autoRenew")}/>
          </div>
          <div style={{padding:"16px 20px 8px",fontSize:12,fontWeight:600,color:C.grayLight,textTransform:"uppercase",letterSpacing:"0.08em",fontFamily:"'DM Sans',sans-serif"}}>Account</div>
          <div style={{background:C.white}}>
            {[{label:"Change Email",action:"editProfile"},{label:"Change Password",action:"forgotPassword"},{label:"Delete Account",danger:true,action:null}].map(({label,danger,action})=>(
              <button key={label} onClick={()=>action&&navigate(action)} style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"15px 20px",background:"none",border:"none",borderBottom:`1px solid ${C.creamBorder}`,cursor:"pointer",textAlign:"left"}}>
                <span style={{fontSize:14,fontWeight:500,color:danger?"#DC2626":C.navy,fontFamily:"'DM Sans',sans-serif"}}>{label}</span>
                {!danger&&<IcChevR/>}
              </button>
            ))}
          </div>
          <div style={{height:40}}/>
        </div>
      </div>
    </div>
  );
};

// ─── Scanner ──────────────────────────────────────────────────
const ScannerScreen = ({ navigate }) => {
  const [scanning, setScanning] = useState(true);
  const [found, setFound] = useState(null);
  useEffect(()=>{if(scanning){const t=setTimeout(()=>{setScanning(false);setFound(BOOKS[2]);},2000);return()=>clearTimeout(t);}}, [scanning]);
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:"#0A0A0A"}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50}}>
        {/* Fake camera */}
        <div style={{position:"relative",flex:1,display:"flex",alignItems:"center",justifyContent:"center",background:"#111"}}>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,#111 0%,#1A2B4A 100%)",opacity:.9}}/>
          <div style={{position:"relative",zIndex:2,width:220,height:220,display:"flex",alignItems:"center",justifyContent:"center"}}>
            {/* Corner guides */}
            {[{top:0,left:0,bt:"none",br:"none"},{top:0,right:0,bt:"none",bl:"none"},{bottom:0,left:0,bb:"none",br:"none"},{bottom:0,right:0,bb:"none",bl:"none"}].map((style,i)=>(
              <div key={i} style={{position:"absolute",...style,width:30,height:30,borderTop:style.bt?undefined:`3px solid ${C.gold}`,borderBottom:style.bb?undefined:`3px solid ${C.gold}`,borderLeft:style.bl?undefined:`3px solid ${C.gold}`,borderRight:style.br?undefined:`3px solid ${C.gold}`}}/>
            ))}
            {scanning&&<div style={{position:"absolute",width:200,height:2,background:`linear-gradient(90deg,transparent,${C.gold},transparent)`,animation:"scan 1.5s ease-in-out infinite"}}/>}
            {found&&(
              <div style={{background:"rgba(31,107,66,0.9)",padding:"16px",borderRadius:12,textAlign:"center"}}>
                <div style={{fontSize:24,marginBottom:8}}>✓</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:700,color:"white"}}>{found.title}</div>
                <div style={{fontSize:12,color:"rgba(255,255,255,0.7)",marginTop:4}}>{found.author}</div>
              </div>
            )}
          </div>
          <div style={{position:"absolute",bottom:120,left:0,right:0,textAlign:"center"}}>
            <div style={{fontSize:14,color:"rgba(255,255,255,0.7)",fontFamily:"'DM Sans',sans-serif"}}>{scanning?"Align barcode or QR code in frame":"Book identified!"}</div>
          </div>
          {/* Scanner toggle buttons */}
          <div style={{position:"absolute",bottom:40,left:0,right:0,display:"flex",gap:16,justifyContent:"center"}}>
            <button onClick={()=>navigate(-1)} style={{padding:"10px 24px",background:"rgba(255,255,255,0.12)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:100,fontSize:14,color:"white",fontFamily:"'DM Sans',sans-serif",cursor:"pointer"}}>Cancel</button>
            {found&&<button onClick={()=>navigate('bookDetail',{bookId:found.id})} style={{padding:"10px 24px",background:C.gold,border:"none",borderRadius:100,fontSize:14,fontWeight:600,color:"white",fontFamily:"'DM Sans',sans-serif",cursor:"pointer"}}>View Book</button>}
            {!found&&<button onClick={()=>{setScanning(false);setFound(BOOKS[0]);}} style={{padding:"10px 24px",background:"rgba(255,255,255,0.12)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:100,fontSize:14,color:"white",fontFamily:"'DM Sans',sans-serif",cursor:"pointer"}}>Enter ISBN</button>}
          </div>
        </div>
        <style>{`@keyframes scan{0%{transform:translateY(-90px)}50%{transform:translateY(90px)}100%{transform:translateY(-90px)}}`}</style>
      </div>
    </div>
  );
};

// ─── Help ─────────────────────────────────────────────────────
const HelpScreen = ({ navigate }) => {
  const [openFaq, setOpenFaq] = useState(null);
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <LLNavBar title="Help & Support" onBack={()=>navigate('account')}/>
        <div style={{flex:1,overflowY:"auto"}}>
          <div style={{padding:"20px 20px 0"}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:C.navy,marginBottom:16}}>Frequently Asked Questions</div>
            {FAQS.map((faq,i)=>(
              <div key={i} style={{background:C.white,borderRadius:14,marginBottom:10,overflow:"hidden",border:`1px solid ${C.creamBorder}`}}>
                <button onClick={()=>setOpenFaq(openFaq===i?null:i)} style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"15px 16px",background:"none",border:"none",cursor:"pointer",textAlign:"left"}}>
                  <span style={{fontSize:14,fontWeight:600,color:C.navy,fontFamily:"'DM Sans',sans-serif",flex:1,marginRight:10}}>{faq.q}</span>
                  <span style={{fontSize:18,color:C.grayLight,flexShrink:0,transform:openFaq===i?"rotate(180deg)":"none",transition:"transform 0.2s",display:"block"}}>▾</span>
                </button>
                {openFaq===i&&<div style={{padding:"0 16px 15px",fontSize:13,color:C.gray,lineHeight:1.65}}>{faq.a}</div>}
              </div>
            ))}
          </div>
          <div style={{padding:"20px"}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:C.navy,marginBottom:14}}>Contact Us</div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {[{icon:"💬",label:"Live Chat",sub:"Usually replies in minutes"},{icon:"📧",label:"Email Support",sub:"support@lexisloft.com"},{icon:"📞",label:"Call Us",sub:"+44 20 7946 0000"}].map(({icon,label,sub})=>(
                <div key={label} style={{display:"flex",gap:14,padding:"15px",background:C.white,borderRadius:14,border:`1px solid ${C.creamBorder}`,alignItems:"center",cursor:"pointer"}}>
                  <div style={{fontSize:24}}>{icon}</div>
                  <div>
                    <div style={{fontSize:14,fontWeight:600,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>{label}</div>
                    <div style={{fontSize:12,color:C.gray}}>{sub}</div>
                  </div>
                  <div style={{marginLeft:"auto"}}><IcChevR/></div>
                </div>
              ))}
            </div>
          </div>
          <div style={{height:40}}/>
        </div>
      </div>
    </div>
  );
};

// ─── Order Detail ─────────────────────────────────────────────
const OrderDetailScreen = ({ navigate, params }) => {
  const { order } = params||{};
  if (!order) return null;
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <LLNavBar title="Order Details" onBack={()=>navigate('orderHistory')}/>
        <div style={{flex:1,overflowY:"auto",padding:"20px"}}>
          <div style={{background:C.white,borderRadius:16,padding:"16px",border:`1px solid ${C.creamBorder}`,marginBottom:16}}>
            {[["Order ID",order.orderId],["Date",order.date],["Status","Completed"],["Total",`$${order.total.toFixed(2)}`]].map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${C.creamBorder}`}}>
                <span style={{fontSize:13,color:C.gray}}>{k}</span>
                <span style={{fontSize:13,fontWeight:600,color:v==="Completed"?C.green:C.navy}}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:C.navy,marginBottom:12}}>Items</div>
          {order.items.map(item=>{
            const book=BOOKS.find(b=>b.id===item.bookId); if(!book) return null;
            return(
              <div key={item.bookId} style={{display:"flex",gap:14,padding:"14px",background:C.white,borderRadius:14,border:`1px solid ${C.creamBorder}`,marginBottom:10,alignItems:"center",cursor:"pointer"}} onClick={()=>navigate('bookDetail',{bookId:book.id})}>
                <LLBookCover book={book} width={56} height={80}/>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:700,color:C.navy}}>{book.title}</div>
                  <div style={{fontSize:12,color:C.gray,marginBottom:6}}>{book.author}</div>
                  <div style={{fontSize:13,fontWeight:700,color:C.gold}}>${item.price.toFixed(2)}</div>
                </div>
                <IcChevR/>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ─── Terms / Privacy placeholder ─────────────────────────────
const LegalScreen = ({ navigate, params }) => {
  const isTerms = (params||{}).type !== "privacy";
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <LLNavBar title={isTerms?"Terms of Service":"Privacy Policy"} onBack={()=>navigate('account')}/>
        <div style={{flex:1,overflowY:"auto",padding:"24px"}}>
          {[1,2,3,4].map(i=>(
            <div key={i} style={{marginBottom:24}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:C.navy,marginBottom:8}}>Section {i}</div>
              <div style={{fontSize:14,color:C.gray,lineHeight:1.75}}>This section contains the terms and conditions for {isTerms?"using the Lexis Loft Library application":"how Lexis Loft Library collects, uses, and protects your personal data"}. Please read carefully before {isTerms?"using the service":"continuing"}.</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

Object.assign(window,{AccountScreen,EditProfileScreen,OrderHistoryScreen,SettingsScreen,ScannerScreen,HelpScreen,OrderDetailScreen,LegalScreen});

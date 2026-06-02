// Lexis Loft Library — Shared UI Components

// ─── Colour tokens ──────────────────────────────────────────
const C = {
  navy:"#1A2B4A", navyDark:"#0F1B30",
  cream:"#FDFAF3", creamMid:"#F5EDD8", creamBorder:"#EDE8E0",
  gold:"#C4963A", goldLight:"#DFB96A",
  gray:"#6B6B6B", grayLight:"#B8B0A0",
  white:"#FFFFFF",
  green:"#1F6B42", greenBg:"#E8F5EE", greenDot:"#2D8B5E",
  orange:"#9A3412", orangeBg:"#FFF7ED", orangeDot:"#EA580C",
  red:"#991B1B", redBg:"#FEF2F2", redDot:"#DC2626",
  blue:"#1E40AF", blueBg:"#EFF6FF", blueDot:"#3B82F6",
};

// ─── Icons ──────────────────────────────────────────────────
const IcHome    = ({c=C.navy,s=22})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{display:"block"}}><path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-5.5a1 1 0 00-1-1h-4a1 1 0 00-1 1V21H4a1 1 0 01-1-1V10.5z" fill={c}/></svg>;
const IcSearch  = ({c=C.navy,s=22})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{display:"block"}}><circle cx="11" cy="11" r="7" stroke={c} strokeWidth="2"/><path d="M16.5 16.5L21 21" stroke={c} strokeWidth="2.5" strokeLinecap="round"/></svg>;
const IcLib     = ({c=C.navy,s=22})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{display:"block"}}><rect x="3"  y="3" width="5" height="18" rx="1.5" fill={c}/><rect x="10" y="3" width="5" height="18" rx="1.5" fill={c} opacity=".65"/><path d="M18 4l3.5 17" stroke={c} strokeWidth="2" strokeLinecap="round" opacity=".45"/></svg>;
const IcHeart   = ({c=C.navy,s=22,filled=false})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{display:"block"}}><path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5 2 5.41 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.08C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.41 22 8.5c0 3.77-3.4 6.86-8.55 11.54L12 21.35z" fill={filled?c:"none"} stroke={c} strokeWidth="1.8"/></svg>;
const IcPerson  = ({c=C.navy,s=22})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{display:"block"}}><circle cx="12" cy="8" r="4" fill={c}/><path d="M4 20c0-3.31 3.58-6 8-6s8 2.69 8 6" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg>;
const IcBell    = ({c=C.navy,s=22})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{display:"block"}}><path d="M12 3C8.68 3 6 5.68 6 9v5l-2 2v1h16v-1l-2-2V9c0-3.32-2.68-6-6-6z" fill={c}/><path d="M10 19a2 2 0 004 0H10z" fill={c}/></svg>;
const IcBack    = ({c=C.navy,s=24})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{display:"block"}}><path d="M15 18L9 12l6-6" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IcCart    = ({c=C.navy,s=22})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{display:"block"}}><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6zM3 6h18M16 10a4 4 0 01-8 0" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IcScan    = ({c=C.navy,s=22})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{display:"block"}}><path d="M4 9V5a1 1 0 011-1h4M15 4h4a1 1 0 011 1v4M20 15v4a1 1 0 01-1 1h-4M9 20H5a1 1 0 01-1-1v-4" stroke={c} strokeWidth="1.8" strokeLinecap="round"/><path d="M3 12h18" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg>;
const IcFilter  = ({c=C.navy,s=20})=><svg width={s} height={s} viewBox="0 0 20 20" fill="none" style={{display:"block"}}><path d="M2 5h16M5 10h10M8 15h4" stroke={c} strokeWidth="1.6" strokeLinecap="round"/></svg>;
const IcChevR   = ({c=C.grayLight,s=18})=><svg width={s} height={s} viewBox="0 0 18 18" fill="none" style={{display:"block"}}><path d="M6 4l5 5-5 5" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IcCheck   = ({c=C.white,s=22})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{display:"block"}}><path d="M20 6L9 17l-5-5" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IcClose   = ({c=C.gray,s=20})=><svg width={s} height={s} viewBox="0 0 20 20" fill="none" style={{display:"block"}}><path d="M5 5l10 10M15 5L5 15" stroke={c} strokeWidth="1.8" strokeLinecap="round"/></svg>;
const IcTrash   = ({c=C.red,s=18})=><svg width={s} height={s} viewBox="0 0 18 18" fill="none" style={{display:"block"}}><path d="M3 4.5h12M7.5 4.5v-2h3v2M5.5 4.5l.75 10h5.5l.75-10" stroke={c} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IcStar    = ({c="#C4963A",s=14,filled=true})=><svg width={s} height={s} viewBox="0 0 14 14" fill="none" style={{display:"block"}}><path d="M7 1l1.5 4H13l-3.75 2.5 1.25 4L7 9.5 3.5 11.5l1.25-4L1 5h4.5L7 1z" fill={filled?c:"none"} stroke={c} strokeWidth="0.8"/></svg>;
const IcSettings= ({c=C.gray,s=20})=><svg width={s} height={s} viewBox="0 0 20 20" fill="none" style={{display:"block"}}><path d="M10 13a3 3 0 100-6 3 3 0 000 6z" stroke={c} strokeWidth="1.4"/><path d="M17.5 10l-1.2-2.1.6-2.4-2.4-.6-2.1-1.2L10 2.5 7.6 3.7 5.5 3.1l-.6 2.4L3.5 7.6 2.5 10l1.2 2.1-.6 2.4 2.4.6 2.1 1.2 2.4.7 2.4-.7 2.1-1.2 2.4-.6-.6-2.4 1.2-2.1z" stroke={c} strokeWidth="1.4"/></svg>;
const IcHelp    = ({c=C.gray,s=20})=><svg width={s} height={s} viewBox="0 0 20 20" fill="none" style={{display:"block"}}><circle cx="10" cy="10" r="8" stroke={c} strokeWidth="1.4"/><path d="M7.5 7.5a2.5 2.5 0 015 0c0 1.5-2.5 2-2.5 3.5M10 14.5v.5" stroke={c} strokeWidth="1.6" strokeLinecap="round"/></svg>;
const IcLogout  = ({c="#DC2626",s=20})=><svg width={s} height={s} viewBox="0 0 20 20" fill="none" style={{display:"block"}}><path d="M8 4H4.5A1.5 1.5 0 003 5.5v9A1.5 1.5 0 004.5 16H8M12 13l4-3-4-3M7 10h9" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IcBook    = ({c=C.navy,s=20})=><svg width={s} height={s} viewBox="0 0 20 20" fill="none" style={{display:"block"}}><path d="M4 3h8a3 3 0 013 3v11l-5.5-2.5L4 17V3z" stroke={c} strokeWidth="1.4" fill={c} fillOpacity=".1" strokeLinejoin="round"/><path d="M4 3v14" stroke={c} strokeWidth="1.4"/></svg>;
const IcNotif   = ({c=C.gold,s=20})=><svg width={s} height={s} viewBox="0 0 20 20" fill="none" style={{display:"block"}}><circle cx="10" cy="10" r="8" stroke={c} strokeWidth="1.4"/><path d="M10 6v4l2.5 2.5" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;

// ─── Status Bar ─────────────────────────────────────────────
const LLStatusBar = () => (
  <div style={{position:"absolute",top:0,left:0,right:0,height:50,zIndex:50,display:"flex",alignItems:"flex-end",justifyContent:"space-between",padding:"0 26px 9px",pointerEvents:"none"}}>
    <span style={{fontSize:15,fontWeight:600,fontFamily:"'DM Sans',sans-serif",color:C.navy,letterSpacing:"-0.3px"}}>9:41</span>
    <div style={{display:"flex",alignItems:"center",gap:6}}>
      <svg width={16} height={11} viewBox="0 0 16 11" fill="none"><rect x="0" y="4" width="3" height="7" rx="0.5" fill={C.navy}/><rect x="4.5" y="2.5" width="3" height="8.5" rx="0.5" fill={C.navy}/><rect x="9" y="0.5" width="3" height="10.5" rx="0.5" fill={C.navy}/><rect x="13.5" y="3" width="2" height="8" rx="0.5" fill={C.navy} opacity=".3"/></svg>
      <svg width={25} height={12} viewBox="0 0 25 12" fill="none"><rect x=".5" y=".5" width="21" height="11" rx="3.5" stroke={C.navy} strokeOpacity=".3"/><rect x="2" y="2" width="17" height="8" rx="2" fill={C.navy}/><path d="M23 4v4a2 2 0 000-4z" fill={C.navy} fillOpacity=".35"/></svg>
    </div>
  </div>
);

// ─── Bottom Navigation ───────────────────────────────────────
const LLBottomNav = ({activeTab,navigate,cartCount=0})=> {
  const tabs=[{id:"home",label:"Home",Icon:IcHome},{id:"search",label:"Search",Icon:IcSearch},{id:"myLibrary",label:"Library",Icon:IcLib},{id:"wishlist",label:"Wishlist",Icon:IcHeart},{id:"account",label:"Account",Icon:IcPerson}];
  return (
    <div style={{position:"absolute",bottom:0,left:0,right:0,height:83,background:C.white,borderTop:`1px solid ${C.creamBorder}`,display:"flex",paddingBottom:20,paddingTop:4,zIndex:40}}>
      {tabs.map(({id,label,Icon})=>{
        const active=activeTab===id;
        return(
          <button key={id} onClick={()=>navigate(id)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:3,background:"none",border:"none",cursor:"pointer",padding:0,position:"relative"}}>
            <Icon c={active?C.navy:C.grayLight} s={22}/>
            <span style={{fontSize:10,fontFamily:"'DM Sans',sans-serif",fontWeight:active?600:400,color:active?C.navy:C.grayLight}}>{label}</span>
            {active&&<div style={{position:"absolute",bottom:0,width:4,height:4,borderRadius:"50%",background:C.gold}}/>}
          </button>
        );
      })}
    </div>
  );
};

// ─── NavBar ──────────────────────────────────────────────────
const LLNavBar = ({title,onBack,rightEl,transparent=false})=>(
  <div style={{height:56,display:"flex",alignItems:"center",paddingLeft:4,paddingRight:16,background:transparent?"transparent":C.white,borderBottom:transparent?"none":`1px solid ${C.creamBorder}`,position:"relative",flexShrink:0,zIndex:10}}>
    {onBack
      ?<button onClick={onBack} style={{width:44,height:44,display:"flex",alignItems:"center",justifyContent:"center",background:"none",border:"none",cursor:"pointer",borderRadius:22,flexShrink:0}}><IcBack c={C.navy}/></button>
      :<div style={{width:44,flexShrink:0}}/>
    }
    <div style={{flex:1,textAlign:"center",fontFamily:"'Playfair Display',Georgia,serif",fontSize:18,fontWeight:700,color:C.navy,letterSpacing:"-0.3px"}}>{title}</div>
    <div style={{width:44,display:"flex",justifyContent:"flex-end"}}>{rightEl||null}</div>
  </div>
);

// ─── Book Cover ──────────────────────────────────────────────
const LLBookCover = ({book,width=100,height=145})=>{
  const fs=(n)=>Math.max(7,Math.round(n*width/100));
  return(
    <div style={{width,height,flexShrink:0,borderRadius:6,position:"relative",overflow:"hidden",background:`linear-gradient(155deg,${book.coverBg}EE 0%,${book.coverBg} 100%)`,boxShadow:"2px 4px 16px rgba(0,0,0,0.32)"}}>
      <div style={{position:"absolute",inset:6,border:`1px solid ${book.coverAccent}44`,borderRadius:2,pointerEvents:"none",zIndex:2}}/>
      <div style={{position:"absolute",inset:12,display:"flex",flexDirection:"column",zIndex:1}}>
        <div style={{fontSize:fs(6.5),color:book.coverAccent,letterSpacing:"0.12em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif",fontWeight:500,opacity:.85,marginBottom:4}}>{book.genre}</div>
        <div style={{height:1,background:book.coverAccent,opacity:.3,marginBottom:6}}/>
        <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div style={{color:"rgba(255,255,255,0.95)",fontSize:fs(10),fontFamily:"'Playfair Display',Georgia,serif",fontWeight:700,lineHeight:1.25,textAlign:"center",textShadow:"0 1px 3px rgba(0,0,0,0.3)",overflow:"hidden",display:"-webkit-box",WebkitLineClamp:5,WebkitBoxOrient:"vertical"}}>{book.title}</div>
        </div>
        <div style={{height:1,background:book.coverAccent,opacity:.3,margin:"6px 0 5px"}}/>
        <div style={{fontSize:fs(7),color:book.coverAccent,textAlign:"center",fontFamily:"'DM Sans',sans-serif",fontStyle:"italic",letterSpacing:"0.04em",overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}}>{book.author}</div>
      </div>
    </div>
  );
};

// ─── Book Card (tall cover-art) ──────────────────────────────
const LLBookCard = ({book,onPress})=>(
  <div onClick={onPress} style={{width:122,flexShrink:0,background:C.white,borderRadius:12,overflow:"hidden",boxShadow:"0 2px 12px rgba(26,43,74,0.09)",cursor:"pointer"}}>
    <LLBookCover book={book} width={122} height={175}/>
    <div style={{padding:"10px 10px 12px"}}>
      <div style={{fontSize:12,fontWeight:700,color:C.navy,fontFamily:"'Playfair Display',serif",lineHeight:1.3,marginBottom:3,overflow:"hidden",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{book.title}</div>
      <div style={{fontSize:11,color:C.gray,marginBottom:7}}>{book.author}</div>
      <LLStatusBadge status={book.available?"available":"unavailable"} small/>
    </div>
  </div>
);

// ─── Book Card Row (horizontal) ──────────────────────────────
const LLBookCardRow = ({book,onPress,showPrice=false})=>(
  <div onClick={onPress} style={{display:"flex",gap:14,padding:"14px 20px",background:C.white,cursor:"pointer",borderBottom:`1px solid ${C.creamBorder}`}}>
    <LLBookCover book={book} width={60} height={88}/>
    <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",gap:3}}>
      <div style={{fontSize:14,fontWeight:700,color:C.navy,fontFamily:"'Playfair Display',serif",lineHeight:1.3}}>{book.title}</div>
      <div style={{fontSize:12,color:C.gray}}>{book.author}</div>
      <div style={{display:"flex",gap:8,alignItems:"center",marginTop:4}}>
        <LLStatusBadge status={book.available?"available":"unavailable"} small/>
        {showPrice&&<span style={{fontSize:12,fontWeight:600,color:C.gold}}>${book.price}</span>}
      </div>
    </div>
    <IcChevR/>
  </div>
);

// ─── Status Badge ────────────────────────────────────────────
const LLStatusBadge = ({status,small=false})=>{
  const cfg={
    available: {bg:C.greenBg,  color:C.green,  dot:C.greenDot,  text:"Available"},
    unavailable:{bg:C.redBg,   color:C.red,    dot:C.redDot,    text:"Unavailable"},
    borrowed:   {bg:C.orangeBg,color:C.orange, dot:C.orangeDot, text:"Borrowed"},
    held:       {bg:C.blueBg,  color:C.blue,   dot:C.blueDot,   text:"On Hold"},
    dueSoon:    {bg:"#FEF9C3", color:"#854D0E",dot:"#CA8A04",   text:"Due Soon"},
    ready:      {bg:C.greenBg, color:C.green,  dot:C.greenDot,  text:"Ready to Borrow"},
  }[status]||{bg:C.greenBg,color:C.green,dot:C.greenDot,text:"Available"};
  return(
    <span style={{background:cfg.bg,color:cfg.color,padding:small?"2px 7px":"4px 10px",borderRadius:100,fontSize:small?10:12,fontWeight:600,display:"inline-flex",alignItems:"center",gap:4,fontFamily:"'DM Sans',sans-serif",lineHeight:1}}>
      <span style={{width:small?4:5,height:small?4:5,borderRadius:"50%",background:cfg.dot,flexShrink:0,display:"inline-block"}}/>
      {cfg.text}
    </span>
  );
};

// ─── Star Rating ─────────────────────────────────────────────
const LLStarRating = ({rating,count,size="sm"})=>{
  const s=size==="sm"?13:16;
  return(
    <div style={{display:"flex",alignItems:"center",gap:3}}>
      <div style={{display:"flex",gap:1}}>{[1,2,3,4,5].map(i=><IcStar key={i} s={s} filled={i<=Math.round(rating)}/>)}</div>
      <span style={{fontSize:size==="sm"?12:14,color:C.gray,fontFamily:"'DM Sans',sans-serif"}}>{rating}{count?" ("+count.toLocaleString()+")":""}</span>
    </div>
  );
};

// ─── Section Header ──────────────────────────────────────────
const LLSectionHeader = ({title,onSeeAll})=>(
  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"20px 20px 12px"}}>
    <span style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:C.navy}}>{title}</span>
    {onSeeAll&&<button onClick={onSeeAll} style={{background:"none",border:"none",cursor:"pointer",color:C.gold,fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>See all</button>}
  </div>
);

// ─── Empty State ─────────────────────────────────────────────
const LLEmptyState = ({icon,title,body,cta,onCta})=>(
  <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"60px 40px",textAlign:"center"}}>
    <div style={{width:72,height:72,borderRadius:36,background:C.creamMid,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}>{icon}</div>
    <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:C.navy,marginBottom:8}}>{title}</div>
    <div style={{fontSize:14,color:C.gray,lineHeight:1.65,marginBottom:cta?28:0}}>{body}</div>
    {cta&&<LLBtn label={cta} onPress={onCta}/>}
  </div>
);

// ─── Offline Banner ──────────────────────────────────────────
const LLOfflineBanner = ()=>(
  <div style={{background:"#1A1A1A",padding:"10px 20px",display:"flex",alignItems:"center",gap:10}}>
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none"><path d="M2 2l12 12M6.5 4.7A6 6 0 0114 11M10.5 7.3A3 3 0 0112 10" stroke="#FFF" strokeWidth="1.3" strokeLinecap="round"/><circle cx="8" cy="13" r="1" fill="#FFF"/></svg>
    <span style={{fontSize:12,color:"white",fontFamily:"'DM Sans',sans-serif",fontWeight:500}}>You're offline. Showing saved content only.</span>
  </div>
);

// ─── Button ──────────────────────────────────────────────────
const LLBtn = ({label,onPress,variant="primary",disabled=false,fullWidth=true,small=false})=>{
  const vs={
    primary:    {background:disabled?"#B8B0A0":C.navy, color:C.white,  border:"none"},
    gold:       {background:C.gold,  color:C.white,  border:"none"},
    outline:    {background:"transparent", color:C.navy,  border:`1.5px solid ${C.navy}`},
    outlineGold:{background:"transparent", color:C.gold,  border:`1.5px solid ${C.gold}`},
    ghost:      {background:"transparent", color:C.gray,  border:"none"},
    danger:     {background:"#FEF2F2",     color:C.red,   border:`1.5px solid #FECACA`},
  };
  const s=vs[variant]||vs.primary;
  return(
    <button onClick={disabled?undefined:onPress} style={{...s,width:fullWidth?"100%":"auto",padding:small?"10px 20px":"14px 24px",borderRadius:14,fontSize:small?13:15,fontFamily:"'DM Sans',sans-serif",fontWeight:600,cursor:disabled?"default":"pointer",letterSpacing:"0.01em",textAlign:"center"}}>{label}</button>
  );
};

// ─── Input Field ─────────────────────────────────────────────
const LLInput = ({label,value,onChange,placeholder,type="text",rightEl})=>{
  const [focused,setFocused]=React.useState(false);
  return(
    <div style={{marginBottom:16}}>
      {label&&<div style={{fontSize:13,fontWeight:600,color:C.navy,fontFamily:"'DM Sans',sans-serif",marginBottom:6}}>{label}</div>}
      <div style={{position:"relative"}}>
        <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
          onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
          style={{width:"100%",padding:"14px 16px",paddingRight:rightEl?48:16,background:"#F5F0E8",border:`1.5px solid ${focused?C.gold:"transparent"}`,borderRadius:12,fontSize:15,fontFamily:"'DM Sans',sans-serif",color:C.navy,outline:"none",boxSizing:"border-box"}}
        />
        {rightEl&&<div style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)"}}>{rightEl}</div>}
      </div>
    </div>
  );
};

// ─── Divider ─────────────────────────────────────────────────
const LLDivider = ({label})=>(
  <div style={{display:"flex",alignItems:"center",gap:12,margin:"8px 0"}}>
    <div style={{flex:1,height:1,background:C.creamBorder}}/>
    {label&&<span style={{fontSize:12,color:C.grayLight,fontFamily:"'DM Sans',sans-serif"}}>{label}</span>}
    <div style={{flex:1,height:1,background:C.creamBorder}}/>
  </div>
);

Object.assign(window,{
  C,
  IcHome,IcSearch,IcLib,IcHeart,IcPerson,IcBell,IcBack,IcCart,IcScan,
  IcFilter,IcChevR,IcCheck,IcClose,IcTrash,IcStar,IcSettings,IcHelp,
  IcLogout,IcBook,IcNotif,
  LLStatusBar,LLBottomNav,LLNavBar,
  LLBookCover,LLBookCard,LLBookCardRow,
  LLStatusBadge,LLStarRating,LLSectionHeader,
  LLEmptyState,LLOfflineBanner,LLBtn,LLInput,LLDivider,
});

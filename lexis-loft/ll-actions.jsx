// Lexis Loft Library — Borrow, Hold, Cart, Checkout, Confirm
const { useState } = React;
const {
  C, BOOKS, LLStatusBar, LLNavBar, LLBookCover, LLStatusBadge,
  LLBtn, LLInput, LLDivider, IcCheck, IcBack, IcChevR, IcClose, IcTrash
} = window;

// ─── Borrow Confirm ───────────────────────────────────────────
const BorrowConfirmScreen = ({ navigate, params, borrowBook }) => {
  const { bookId } = params||{};
  const book = BOOKS.find(b=>b.id===bookId)||BOOKS[0];
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const dueDate = new Date(Date.now()+21*86400000).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});

  if (done) return (
    <div style={{width:"100%",height:"100%",background:C.cream,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40,textAlign:"center"}}>
      <div style={{width:80,height:80,borderRadius:40,background:C.greenBg,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:24,boxShadow:"0 4px 20px rgba(31,107,66,0.2)"}}>
        <IcCheck c={C.green} s={40}/>
      </div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:C.navy,marginBottom:10}}>Enjoy your read!</div>
      <LLBookCover book={book} width={80} height={116}/>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:C.navy,marginTop:16,marginBottom:6}}>{book.title}</div>
      <div style={{fontSize:13,color:C.gray,marginBottom:6}}>by {book.author}</div>
      <div style={{background:C.greenBg,borderRadius:12,padding:"12px 20px",marginTop:12,marginBottom:32}}>
        <div style={{fontSize:13,fontWeight:600,color:C.green}}>📚 Borrowed successfully</div>
        <div style={{fontSize:12,color:C.green,marginTop:4}}>Due date: {dueDate}</div>
      </div>
      <LLBtn label="Go to My Library" onPress={()=>navigate('myLibrary')}/>
      <div style={{marginTop:12}}><LLBtn label="Continue Browsing" onPress={()=>navigate('home')} variant="ghost"/></div>
    </div>
  );
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,overflowY:"auto",paddingTop:50}}>
        <LLNavBar title="Borrow Book" onBack={()=>navigate(-1)}/>
        <div style={{padding:"28px 24px"}}>
          {/* Book summary */}
          <div style={{background:C.white,borderRadius:20,padding:"20px",display:"flex",gap:16,marginBottom:24,boxShadow:"0 2px 12px rgba(26,43,74,0.07)"}}>
            <LLBookCover book={book} width={80} height={116}/>
            <div style={{flex:1}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:C.navy,marginBottom:5,lineHeight:1.3}}>{book.title}</div>
              <div style={{fontSize:13,color:C.gray,marginBottom:10}}>by {book.author}</div>
              <LLStatusBadge status="available"/>
            </div>
          </div>
          {/* Loan terms */}
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:C.navy,marginBottom:16}}>Loan Terms</div>
          <div style={{background:C.white,borderRadius:16,border:`1px solid ${C.creamBorder}`,overflow:"hidden",marginBottom:24}}>
            {[
              ["Cost","Free to borrow"],
              ["Loan period","21 days"],
              ["Due date",dueDate],
              ["Renewals","1 renewal allowed"],
              ["Format","Digital access"],
            ].map(([k,v],i)=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"13px 16px",borderBottom:i<4?`1px solid ${C.creamBorder}`:"none"}}>
                <span style={{fontSize:14,color:C.gray,fontFamily:"'DM Sans',sans-serif"}}>{k}</span>
                <span style={{fontSize:14,fontWeight:600,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{fontSize:12,color:C.grayLight,lineHeight:1.6,marginBottom:28,textAlign:"center"}}>
            By borrowing this book you agree to the Lexis Loft lending terms. The book will be automatically returned on the due date.
          </div>
          <LLBtn label={loading?"Borrowing…":"Confirm Borrow"} onPress={()=>{setLoading(true);setTimeout(()=>{borrowBook&&borrowBook(book.id);setDone(true);},1100);}} disabled={loading}/>
        </div>
      </div>
    </div>
  );
};

// ─── Hold Confirm ─────────────────────────────────────────────
const HoldConfirmScreen = ({ navigate, params, placeHold }) => {
  const { bookId } = params||{};
  const book = BOOKS.find(b=>b.id===bookId)||BOOKS[0];
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const waitPos = Math.floor(Math.random()*8)+2;

  if (done) return (
    <div style={{width:"100%",height:"100%",background:C.cream,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40,textAlign:"center"}}>
      <div style={{width:80,height:80,borderRadius:40,background:C.blueBg,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:24,boxShadow:"0 4px 20px rgba(59,130,246,0.2)"}}>
        <svg width={40} height={40} viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="16" stroke="#3B82F6" strokeWidth="2"/><path d="M20 12v8l5 5" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:C.navy,marginBottom:10}}>Hold Placed!</div>
      <div style={{fontSize:15,color:C.gray,lineHeight:1.65,marginBottom:24}}>You're position <strong style={{color:C.navy}}>#{waitPos}</strong> in the queue for <strong style={{color:C.navy}}>{book.title}</strong>. We'll notify you when it's ready.</div>
      <LLBtn label="View My Holds" onPress={()=>navigate('myLibrary')}/>
      <div style={{marginTop:12}}><LLBtn label="Continue Browsing" onPress={()=>navigate('home')} variant="ghost"/></div>
    </div>
  );
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,overflowY:"auto",paddingTop:50}}>
        <LLNavBar title="Reserve Book" onBack={()=>navigate(-1)}/>
        <div style={{padding:"28px 24px"}}>
          <div style={{background:C.white,borderRadius:20,padding:"20px",display:"flex",gap:16,marginBottom:24,boxShadow:"0 2px 12px rgba(26,43,74,0.07)"}}>
            <LLBookCover book={book} width={80} height={116}/>
            <div style={{flex:1}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:C.navy,marginBottom:5,lineHeight:1.3}}>{book.title}</div>
              <div style={{fontSize:13,color:C.gray,marginBottom:10}}>by {book.author}</div>
              <LLStatusBadge status="unavailable"/>
            </div>
          </div>
          <div style={{background:C.blueBg,borderRadius:16,padding:"16px",marginBottom:24}}>
            <div style={{fontSize:14,fontWeight:600,color:C.blue,fontFamily:"'DM Sans',sans-serif",marginBottom:4}}>About the waitlist</div>
            <div style={{fontSize:13,color:C.blue,lineHeight:1.6}}>You will be placed at position #{waitPos} in the queue. You'll receive a notification when this book becomes available and you'll have 3 days to borrow it.</div>
          </div>
          <div style={{background:C.white,borderRadius:16,border:`1px solid ${C.creamBorder}`,overflow:"hidden",marginBottom:24}}>
            {[["Current position",`#${waitPos} in queue`],["Est. wait","~4 weeks"],["Hold expires","3 days after ready"],["Notification","Push & email"],].map(([k,v],i)=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"13px 16px",borderBottom:i<3?`1px solid ${C.creamBorder}`:"none"}}>
                <span style={{fontSize:14,color:C.gray,fontFamily:"'DM Sans',sans-serif"}}>{k}</span>
                <span style={{fontSize:14,fontWeight:600,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>{v}</span>
              </div>
            ))}
          </div>
          <LLBtn label={loading?"Placing hold…":"Confirm Hold"} onPress={()=>{setLoading(true);setTimeout(()=>{placeHold&&placeHold(book.id);setDone(true);},900);}} disabled={loading}/>
        </div>
      </div>
    </div>
  );
};

// ─── Cart ─────────────────────────────────────────────────────
const CartScreen = ({ navigate, params, cart, setCart, addToCart }) => {
  const { addBookId } = params||{};
  const [localCart, setLocalCart] = useState(()=>{
    const base = cart||[];
    if (addBookId && !base.some(c=>c.bookId===addBookId)) {
      return [...base,{bookId:addBookId,price:BOOKS.find(b=>b.id===addBookId)?.price||0}];
    }
    return base;
  });
  const total = localCart.reduce((s,item)=>s+(item.price||BOOKS.find(b=>b.id===item.bookId)?.price||0),0);
  const removeItem = id => setLocalCart(c=>c.filter(x=>x.bookId!==id));

  if (localCart.length===0) return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50}}>
        <LLNavBar title="Cart" onBack={()=>navigate(-1)}/>
        <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 40px",textAlign:"center"}}>
          <div style={{fontSize:48,marginBottom:16}}>🛒</div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:C.navy,marginBottom:10}}>Your cart is empty</div>
          <div style={{fontSize:14,color:C.gray,lineHeight:1.65,marginBottom:28}}>Add books you'd like to purchase. Browse the catalogue to find your next great read.</div>
          <LLBtn label="Browse Books" onPress={()=>navigate('home')}/>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <LLNavBar title={`Cart (${localCart.length})`} onBack={()=>navigate(-1)}/>
        <div style={{flex:1,overflowY:"auto"}}>
          {localCart.map(item=>{
            const book=BOOKS.find(b=>b.id===item.bookId);
            if(!book) return null;
            return(
              <div key={item.bookId} style={{display:"flex",gap:14,padding:"16px 20px",background:C.white,borderBottom:`1px solid ${C.creamBorder}`,alignItems:"center"}}>
                <LLBookCover book={book} width={60} height={88}/>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:700,color:C.navy,lineHeight:1.3,marginBottom:3}}>{book.title}</div>
                  <div style={{fontSize:12,color:C.gray,marginBottom:8}}>{book.author}</div>
                  <div style={{fontSize:15,fontWeight:700,color:C.gold}}>${(item.price||book.price).toFixed(2)}</div>
                </div>
                <button onClick={()=>removeItem(book.id)} style={{width:36,height:36,borderRadius:10,background:"#FEF2F2",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <IcTrash/>
                </button>
              </div>
            );
          })}
          <div style={{padding:"20px"}}>
            <div style={{background:C.white,borderRadius:16,padding:"16px",border:`1px solid ${C.creamBorder}`,marginBottom:16}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <span style={{fontSize:14,color:C.gray,fontFamily:"'DM Sans',sans-serif"}}>Subtotal</span>
                <span style={{fontSize:14,color:C.navy,fontFamily:"'DM Sans',sans-serif",fontWeight:500}}>${total.toFixed(2)}</span>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <span style={{fontSize:14,color:C.gray,fontFamily:"'DM Sans',sans-serif"}}>Tax</span>
                <span style={{fontSize:14,color:C.navy,fontFamily:"'DM Sans',sans-serif",fontWeight:500}}>${(total*0.08).toFixed(2)}</span>
              </div>
              <div style={{height:1,background:C.creamBorder,margin:"12px 0"}}/>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <span style={{fontSize:16,fontWeight:700,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>Total</span>
                <span style={{fontSize:16,fontWeight:700,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>${(total*1.08).toFixed(2)}</span>
              </div>
            </div>
            <LLBtn label="Proceed to Checkout" onPress={()=>navigate('checkout',{cartItems:localCart,total:total*1.08})}/>
          </div>
          <div style={{height:40}}/>
        </div>
      </div>
    </div>
  );
};

// ─── Checkout ─────────────────────────────────────────────────
const CheckoutScreen = ({ navigate, params }) => {
  const { cartItems=[], total=0 } = params||{};
  const [step, setStep] = useState(1); // 1=payment, 2=review
  const [form, setForm] = useState({cardNumber:"",expiry:"",cvv:"",name:"",email:"sarah@example.com"});
  const [loading, setLoading] = useState(false);
  const set = k => v => setForm(f=>({...f,[k]:v}));

  const formatCard = v => v.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().slice(0,19);
  const formatExpiry = v => { const n=v.replace(/\D/g,'').slice(0,4); return n.length>2?n.slice(0,2)+'/'+n.slice(2):n; };

  if (step===2) return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,overflowY:"auto",paddingTop:50}}>
        <LLNavBar title="Review Order" onBack={()=>setStep(1)}/>
        <div style={{padding:"20px 24px"}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:C.navy,marginBottom:14}}>Order Summary</div>
          {cartItems.map(item=>{
            const book=BOOKS.find(b=>b.id===item.bookId); if(!book) return null;
            return(
              <div key={item.bookId} style={{display:"flex",gap:12,marginBottom:14,padding:"14px",background:C.white,borderRadius:14,border:`1px solid ${C.creamBorder}`}}>
                <LLBookCover book={book} width={48} height={70}/>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:13,fontWeight:700,color:C.navy}}>{book.title}</div>
                  <div style={{fontSize:12,color:C.gray,marginBottom:4}}>{book.author}</div>
                  <div style={{fontSize:13,fontWeight:700,color:C.gold}}>${book.price.toFixed(2)}</div>
                </div>
              </div>
            );
          })}
          <div style={{background:C.white,borderRadius:16,padding:"16px",border:`1px solid ${C.creamBorder}`,marginBottom:16}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <span style={{fontSize:14,color:C.gray}}>Payment method</span>
              <span style={{fontSize:13,fontWeight:600,color:C.navy}}>•••• {form.cardNumber.slice(-4)||"0000"}</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <span style={{fontSize:14,color:C.gray}}>Total</span>
              <span style={{fontSize:14,fontWeight:700,color:C.navy}}>${total.toFixed(2)}</span>
            </div>
          </div>
          <LLBtn label={loading?"Processing…":"Pay Now"} onPress={()=>{setLoading(true);setTimeout(()=>navigate('orderConfirm',{cartItems,total}),1400);}} disabled={loading}/>
          <div style={{textAlign:"center",marginTop:14,fontSize:12,color:C.grayLight}}>🔒 Payments secured by Stripe</div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,overflowY:"auto",paddingTop:50}}>
        <LLNavBar title="Checkout" onBack={()=>navigate(-1)}/>
        {/* Progress */}
        <div style={{display:"flex",padding:"12px 24px",gap:4}}>
          {[1,2].map(s=>(
            <div key={s} style={{flex:1,height:4,borderRadius:2,background:s<=step?C.navy:C.creamBorder}}/>
          ))}
        </div>
        <div style={{padding:"4px 24px 24px"}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:C.navy,marginBottom:20}}>Payment Details</div>
          <LLInput label="Name on card" value={form.name} onChange={set('name')} placeholder="Sarah Johnson"/>
          <LLInput label="Card number" value={form.cardNumber} onChange={v=>set('cardNumber')(formatCard(v))} placeholder="0000 0000 0000 0000"/>
          <div style={{display:"flex",gap:12}}>
            <div style={{flex:1}}><LLInput label="Expiry" value={form.expiry} onChange={v=>set('expiry')(formatExpiry(v))} placeholder="MM/YY"/></div>
            <div style={{flex:1}}><LLInput label="CVV" value={form.cvv} onChange={v=>set('cvv')(v.slice(0,4))} placeholder="•••" type="password"/></div>
          </div>
          <LLInput label="Email for receipt" value={form.email} onChange={set('email')} placeholder="you@example.com" type="email"/>
          <div style={{marginTop:8}}><LLBtn label="Review Order" onPress={()=>setStep(2)}/></div>
          <div style={{textAlign:"center",marginTop:14,fontSize:12,color:C.grayLight}}>🔒 Your payment info is encrypted and secured by Stripe</div>
          <div style={{display:"flex",justifyContent:"center",gap:12,marginTop:12}}>
            {["VISA","MC","AMEX","Apple Pay"].map(p=>(
              <div key={p} style={{padding:"4px 10px",border:`1px solid ${C.creamBorder}`,borderRadius:6,fontSize:10,color:C.grayLight,fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>{p}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Order Confirmation ───────────────────────────────────────
const OrderConfirmScreen = ({ navigate, params }) => {
  const { cartItems=[], total=0 } = params||{};
  const orderId = "LX-2024-"+Math.floor(1000+Math.random()*8999);
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,overflowY:"auto",paddingTop:50}}>
        <div style={{padding:"48px 32px 32px",textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center"}}>
          <div style={{width:88,height:88,borderRadius:44,background:C.greenBg,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:24,boxShadow:"0 6px 24px rgba(31,107,66,0.2)"}}>
            <IcCheck c={C.green} s={44}/>
          </div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:700,color:C.navy,marginBottom:8}}>Order Confirmed!</div>
          <div style={{fontSize:15,color:C.gray,lineHeight:1.65,marginBottom:24}}>Thank you for your purchase. Your books are now in your library.</div>
          <div style={{background:C.white,borderRadius:16,border:`1px solid ${C.creamBorder}`,padding:"16px 20px",width:"100%",marginBottom:24,textAlign:"left"}}>
            <div style={{fontSize:12,color:C.grayLight,marginBottom:6}}>Order ID</div>
            <div style={{fontSize:15,fontWeight:700,color:C.navy,fontFamily:"'DM Sans',sans-serif",marginBottom:12}}>{orderId}</div>
            <div style={{fontSize:12,color:C.grayLight,marginBottom:6}}>Total Paid</div>
            <div style={{fontSize:15,fontWeight:700,color:C.navy}}>${total.toFixed(2)}</div>
          </div>
          {cartItems.map(item=>{
            const book=BOOKS.find(b=>b.id===item.bookId); if(!book) return null;
            return(
              <div key={item.bookId} style={{display:"flex",gap:12,marginBottom:12,padding:"12px 16px",background:C.white,borderRadius:14,border:`1px solid ${C.creamBorder}`,width:"100%",alignItems:"center",textAlign:"left"}}>
                <LLBookCover book={book} width={44} height={64}/>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:13,fontWeight:700,color:C.navy}}>{book.title}</div>
                  <div style={{fontSize:12,color:C.green,fontWeight:600,marginTop:3}}>✓ Added to your library</div>
                </div>
              </div>
            );
          })}
          <div style={{width:"100%",marginTop:8}}>
            <LLBtn label="Go to My Library" onPress={()=>navigate('myLibrary')}/>
            <div style={{marginTop:12}}><LLBtn label="Continue Shopping" onPress={()=>navigate('home')} variant="ghost"/></div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window,{BorrowConfirmScreen,HoldConfirmScreen,CartScreen,CheckoutScreen,OrderConfirmScreen});

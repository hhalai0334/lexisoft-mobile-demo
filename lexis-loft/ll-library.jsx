// Lexis Loft Library — My Library, Wishlist, Notifications, Reading Lists
const { useState } = React;
const {
  C, BOOKS, NOTIFICATIONS_DATA, LL_READING_LISTS,
  LLStatusBar, LLBottomNav, LLNavBar, LLBookCover, LLBookCardRow,
  LLStatusBadge, LLSectionHeader, LLEmptyState, LLBtn,
  IcHeart, IcBell, IcBook, IcTrash, IcChevR, IcClose, IcCheck
} = window;

// ─── My Library ───────────────────────────────────────────────
const MyLibraryScreen = ({ navigate, loans, holds, purchasedBooks }) => {
  const [activeTab, setActiveTab] = useState("loans");
  const tabs = ["loans","holds","purchased"];

  const loansBooks = (loans||[]).map(l=>({...l, book:BOOKS.find(b=>b.id===l.bookId)})).filter(x=>x.book);
  const holdsBooks = (holds||[]).map(h=>({...h, book:BOOKS.find(b=>b.id===h.bookId)})).filter(x=>x.book);
  const purchBooks = (purchasedBooks||[]).map(id=>BOOKS.find(b=>b.id===id)).filter(Boolean);

  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        {/* Header */}
        <div style={{background:C.white,borderBottom:`1px solid ${C.creamBorder}`}}>
          <div style={{padding:"20px 20px 0"}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:C.navy,marginBottom:2}}>My Library</div>
            <div style={{fontSize:13,color:C.gray,marginBottom:14}}>{loansBooks.length} active loan{loansBooks.length!==1?"s":""} · {holdsBooks.length} hold{holdsBooks.length!==1?"s":""}</div>
          </div>
          <div style={{display:"flex",padding:"0 20px"}}>
            {tabs.map(t=>(
              <button key={t} onClick={()=>setActiveTab(t)} style={{flex:1,padding:"10px 0",background:"none",border:"none",borderBottom:activeTab===t?`2px solid ${C.navy}`:"2px solid transparent",cursor:"pointer",fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:activeTab===t?600:400,color:activeTab===t?C.navy:C.gray,textTransform:"capitalize"}}>
                {t==="loans"?"Active Loans":t==="holds"?"Holds":"Purchased"}
              </button>
            ))}
          </div>
        </div>

        <div style={{flex:1,overflowY:"auto"}}>
          {/* LOANS */}
          {activeTab==="loans" && (
            loansBooks.length===0
              ? <LLEmptyState icon={<IcBook c={C.grayLight} s={32}/>} title="No active loans" body="Browse the catalogue and borrow your first book for free." cta="Browse Books" onCta={()=>navigate('home')}/>
              : loansBooks.map(({book,borrowedDate,dueDate,daysLeft})=>(
                <div key={book.id} style={{margin:"12px 16px",background:C.white,borderRadius:20,overflow:"hidden",boxShadow:"0 2px 12px rgba(26,43,74,0.07)"}}>
                  <div style={{display:"flex",gap:14,padding:"16px"}}>
                    <div onClick={()=>navigate('bookDetail',{bookId:book.id})} style={{cursor:"pointer"}}>
                      <LLBookCover book={book} width={72} height={104}/>
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:C.navy,lineHeight:1.3,marginBottom:4}}>{book.title}</div>
                      <div style={{fontSize:12,color:C.gray,marginBottom:8}}>{book.author}</div>
                      <LLStatusBadge status={daysLeft<=3?"dueSoon":"borrowed"}/>
                      <div style={{marginTop:10,fontSize:12,color:C.grayLight}}>Borrowed: {borrowedDate}</div>
                      <div style={{fontSize:12,fontWeight:daysLeft<=3?700:400,color:daysLeft<=3?"#854D0E":C.gray}}>Due: {dueDate} {daysLeft<=3&&`(${daysLeft} days!)`}</div>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div style={{padding:"0 16px 16px"}}>
                    <div style={{height:4,background:C.creamBorder,borderRadius:2,overflow:"hidden",marginBottom:6}}>
                      <div style={{height:"100%",borderRadius:2,background:daysLeft<=3?C.gold:C.navy,width:`${Math.min(100,Math.round((21-daysLeft)/21*100))}%`,transition:"width 0.3s"}}/>
                    </div>
                    <div style={{display:"flex",gap:8}}>
                      <button onClick={()=>navigate('renewConfirm',{bookId:book.id})} style={{flex:1,padding:"8px",background:"#F5F0E8",border:"none",borderRadius:10,fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:600,color:C.navy,cursor:"pointer"}}>Renew Loan</button>
                      <button onClick={()=>navigate('returnConfirm',{bookId:book.id})} style={{flex:1,padding:"8px",background:"#FEF2F2",border:"none",borderRadius:10,fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:600,color:C.red,cursor:"pointer"}}>Return Early</button>
                    </div>
                  </div>
                </div>
              ))
          )}

          {/* HOLDS */}
          {activeTab==="holds" && (
            holdsBooks.length===0
              ? <LLEmptyState icon={<IcBook c={C.grayLight} s={32}/>} title="No holds" body="When a book is unavailable, you can join the waitlist from its detail page." cta="Browse Books" onCta={()=>navigate('home')}/>
              : holdsBooks.map(({book,holdDate,status,position,expiresIn})=>(
                <div key={book.id} style={{margin:"12px 16px",background:C.white,borderRadius:20,overflow:"hidden",boxShadow:"0 2px 12px rgba(26,43,74,0.07)"}}>
                  <div style={{display:"flex",gap:14,padding:"16px"}}>
                    <div onClick={()=>navigate('bookDetail',{bookId:book.id})} style={{cursor:"pointer"}}><LLBookCover book={book} width={72} height={104}/></div>
                    <div style={{flex:1}}>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:C.navy,lineHeight:1.3,marginBottom:4}}>{book.title}</div>
                      <div style={{fontSize:12,color:C.gray,marginBottom:8}}>{book.author}</div>
                      {status==="available"
                        ? <LLStatusBadge status="ready"/>
                        : <LLStatusBadge status="held"/>
                      }
                      {status==="waiting"&&position&&<div style={{marginTop:8,fontSize:12,color:C.gray}}>Position #{position} in queue</div>}
                      {status==="available"&&expiresIn&&<div style={{marginTop:8,fontSize:12,fontWeight:600,color:C.orange}}>Expires in {expiresIn} days — borrow now!</div>}
                      <div style={{fontSize:12,color:C.grayLight,marginTop:4}}>Hold placed: {holdDate}</div>
                    </div>
                  </div>
                  {status==="available" && (
                    <div style={{padding:"0 16px 16px"}}>
                      <button onClick={()=>navigate('borrowConfirm',{bookId:book.id})} style={{width:"100%",padding:"10px",background:C.navy,color:"white",border:"none",borderRadius:12,fontSize:14,fontFamily:"'DM Sans',sans-serif",fontWeight:600,cursor:"pointer"}}>Borrow Now</button>
                    </div>
                  )}
                </div>
              ))
          )}

          {/* PURCHASED */}
          {activeTab==="purchased" && (
            purchBooks.length===0
              ? <LLEmptyState icon={<IcBook c={C.grayLight} s={32}/>} title="No purchased books" body="Books you buy will appear here for unlimited access." cta="Browse Books" onCta={()=>navigate('home')}/>
              : purchBooks.map(book=><LLBookCardRow key={book.id} book={book} onPress={()=>navigate('bookDetail',{bookId:book.id})}/>)
          )}

          {/* Reading Lists */}
          {activeTab==="loans" && (
            <div style={{marginTop:8}}>
              <LLSectionHeader title="Reading Lists" onSeeAll={()=>navigate('readingLists')}/>
              {LL_READING_LISTS.slice(0,2).map(list=>(
                <div key={list.id} onClick={()=>navigate('readingListDetail',{listId:list.id})} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 20px",background:C.white,borderBottom:`1px solid ${C.creamBorder}`,cursor:"pointer"}}>
                  <div style={{display:"flex",gap:-6}}>
                    {list.bookIds.slice(0,3).map((id,i)=>{
                      const b=BOOKS.find(x=>x.id===id); if(!b) return null;
                      return(<div key={id} style={{marginLeft:i>0?-14:0,zIndex:3-i,position:"relative"}}><LLBookCover book={b} width={36} height={52}/></div>);
                    })}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:14,fontWeight:700,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>{list.name}</div>
                    <div style={{fontSize:12,color:C.gray}}>{list.bookIds.length} books · Created {list.createdAt}</div>
                  </div>
                  <IcChevR/>
                </div>
              ))}
            </div>
          )}
          <div style={{height:100}}/>
        </div>
      </div>
      <LLBottomNav activeTab="myLibrary" navigate={navigate}/>
    </div>
  );
};

// ─── Renew Confirm ────────────────────────────────────────────
const RenewConfirmScreen = ({ navigate, params }) => {
  const { bookId } = params||{};
  const book = BOOKS.find(b=>b.id===bookId)||BOOKS[0];
  const [done, setDone] = useState(false);
  const newDue = new Date(Date.now()+21*86400000).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  if (done) return (
    <div style={{width:"100%",height:"100%",background:C.cream,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40,textAlign:"center"}}>
      <div style={{width:72,height:72,borderRadius:36,background:C.greenBg,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}><IcCheck c={C.green} s={36}/></div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:C.navy,marginBottom:8}}>Loan Renewed!</div>
      <div style={{fontSize:14,color:C.gray,marginBottom:28}}>New due date: <strong style={{color:C.navy}}>{newDue}</strong></div>
      <LLBtn label="Back to My Library" onPress={()=>navigate('myLibrary')}/>
    </div>
  );
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,paddingTop:50}}>
        <LLNavBar title="Renew Loan" onBack={()=>navigate(-1)}/>
        <div style={{padding:"28px 24px",display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center"}}>
          <LLBookCover book={book} width={100} height={145}/>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:C.navy,marginTop:20,marginBottom:6}}>{book.title}</div>
          <div style={{fontSize:14,color:C.gray,marginBottom:24}}>by {book.author}</div>
          <div style={{background:C.white,borderRadius:16,border:`1px solid ${C.creamBorder}`,padding:"16px 20px",width:"100%",marginBottom:24,textAlign:"left"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span style={{color:C.gray,fontSize:14}}>New due date</span><span style={{fontWeight:700,color:C.navy,fontSize:14}}>{newDue}</span></div>
            <div style={{display:"flex",justifyContent:"space-between"}}><span style={{color:C.gray,fontSize:14}}>Renewals remaining</span><span style={{fontWeight:700,color:C.navy,fontSize:14}}>0 after this</span></div>
          </div>
          <LLBtn label="Confirm Renewal" onPress={()=>setDone(true)}/>
          <div style={{marginTop:12}}><LLBtn label="Cancel" onPress={()=>navigate(-1)} variant="ghost"/></div>
        </div>
      </div>
    </div>
  );
};

// ─── Return Confirm ───────────────────────────────────────────
const ReturnConfirmScreen = ({ navigate, params, returnBook }) => {
  const { bookId } = params||{};
  const book = BOOKS.find(b=>b.id===bookId)||BOOKS[0];
  const [done, setDone] = useState(false);
  if (done) return (
    <div style={{width:"100%",height:"100%",background:C.cream,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40,textAlign:"center"}}>
      <div style={{width:72,height:72,borderRadius:36,background:C.greenBg,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}><IcCheck c={C.green} s={36}/></div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:C.navy,marginBottom:8}}>Book Returned</div>
      <div style={{fontSize:14,color:C.gray,marginBottom:28}}>Thanks for returning early. Your borrowing slot is now free.</div>
      <LLBtn label="Back to My Library" onPress={()=>navigate('myLibrary')}/>
    </div>
  );
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,paddingTop:50}}>
        <LLNavBar title="Return Book" onBack={()=>navigate(-1)}/>
        <div style={{padding:"28px 24px",display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center"}}>
          <LLBookCover book={book} width={100} height={145}/>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:C.navy,marginTop:20,marginBottom:6}}>{book.title}</div>
          <div style={{background:"#FEF9C3",borderRadius:14,padding:"14px",margin:"20px 0",width:"100%",textAlign:"left"}}>
            <div style={{fontSize:13,fontWeight:600,color:"#854D0E"}}>⚠️ Are you sure?</div>
            <div style={{fontSize:13,color:"#92400E",marginTop:4,lineHeight:1.6}}>Returning early will end your loan immediately. You can always borrow it again later if it's available.</div>
          </div>
          <div style={{width:"100%",display:"flex",flexDirection:"column",gap:10}}>
            <LLBtn label="Yes, Return Book" onPress={()=>{returnBook&&returnBook(book.id);setDone(true);}} variant="danger"/>
            <LLBtn label="Keep Reading" onPress={()=>navigate(-1)} variant="outline"/>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Wishlist ─────────────────────────────────────────────────
const WishlistScreen = ({ navigate, wishlist, toggleWishlist }) => {
  const wishBooks = (wishlist||[]).map(id=>BOOKS.find(b=>b.id===id)).filter(Boolean);
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <LLNavBar title="Wishlist"/>
        <div style={{flex:1,overflowY:"auto"}}>
          {wishBooks.length===0
            ? <LLEmptyState icon={<IcHeart c={C.grayLight} s={32}/>} title="No saved books" body="Tap the heart icon on any book to save it to your wishlist." cta="Discover Books" onCta={()=>navigate('home')}/>
            : wishBooks.map(book=>(
              <div key={book.id} style={{display:"flex",gap:14,padding:"14px 20px",background:C.white,borderBottom:`1px solid ${C.creamBorder}`,alignItems:"center"}}>
                <div onClick={()=>navigate('bookDetail',{bookId:book.id})} style={{cursor:"pointer"}}><LLBookCover book={book} width={60} height={88}/></div>
                <div style={{flex:1,cursor:"pointer"}} onClick={()=>navigate('bookDetail',{bookId:book.id})}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:700,color:C.navy,lineHeight:1.3,marginBottom:3}}>{book.title}</div>
                  <div style={{fontSize:12,color:C.gray,marginBottom:8}}>{book.author}</div>
                  <div style={{display:"flex",gap:8,alignItems:"center"}}><LLStatusBadge status={book.available?"available":"unavailable"} small/><span style={{fontSize:12,color:C.gold,fontWeight:600}}>${book.price}</span></div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  <button onClick={()=>navigate('bookDetail',{bookId:book.id})} style={{width:80,padding:"7px",background:C.navy,border:"none",borderRadius:10,fontSize:11,fontFamily:"'DM Sans',sans-serif",fontWeight:600,color:"white",cursor:"pointer"}}>
                    {book.available?"Borrow":"Reserve"}
                  </button>
                  <button onClick={()=>toggleWishlist&&toggleWishlist(book.id)} style={{width:80,padding:"7px",background:"#FEF2F2",border:"none",borderRadius:10,fontSize:11,fontFamily:"'DM Sans',sans-serif",fontWeight:600,color:C.red,cursor:"pointer"}}>Remove</button>
                </div>
              </div>
            ))
          }
          <div style={{height:100}}/>
        </div>
      </div>
      <LLBottomNav activeTab="wishlist" navigate={navigate}/>
    </div>
  );
};

// ─── Reading Lists ────────────────────────────────────────────
const ReadingListsScreen = ({ navigate }) => {
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <LLNavBar title="Reading Lists" onBack={()=>navigate('myLibrary')}/>
        <div style={{flex:1,overflowY:"auto"}}>
          {LL_READING_LISTS.map(list=>(
            <div key={list.id} onClick={()=>navigate('readingListDetail',{listId:list.id})} style={{margin:"12px 16px",background:C.white,borderRadius:20,padding:"16px",cursor:"pointer",boxShadow:"0 2px 10px rgba(26,43,74,0.06)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                <div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:C.navy}}>{list.name}</div>
                  <div style={{fontSize:12,color:C.gray,marginTop:2}}>{list.bookIds.length} books · {list.createdAt}</div>
                </div>
                <IcChevR/>
              </div>
              <div style={{display:"flex",gap:8}}>
                {list.bookIds.slice(0,4).map(id=>{const b=BOOKS.find(x=>x.id===id);return b?<LLBookCover key={id} book={b} width={52} height={75}/>:null;})}
                {list.bookIds.length>4&&<div style={{width:52,height:75,borderRadius:6,background:C.creamMid,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:C.gray}}>+{list.bookIds.length-4}</div>}
              </div>
            </div>
          ))}
          <div style={{height:40}}/>
        </div>
      </div>
    </div>
  );
};

// ─── Notifications ────────────────────────────────────────────
const NotificationsScreen = ({ navigate, notifications, markAllRead }) => {
  const notifs = notifications||NOTIFICATIONS_DATA;
  const iconFor = type => type==="due"?"⏰":type==="arrival"?"📚":type==="order"?"✅":type==="promo"?"🎉":"🔔";
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",paddingTop:50,overflow:"hidden"}}>
        <LLNavBar title="Notifications" onBack={()=>navigate(-1)}
          rightEl={<button onClick={markAllRead} style={{background:"none",border:"none",cursor:"pointer",color:C.gold,fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>Mark all read</button>}
        />
        <div style={{flex:1,overflowY:"auto"}}>
          {notifs.length===0
            ? <LLEmptyState icon={<span style={{fontSize:32}}>🔔</span>} title="No notifications" body="You're all caught up! We'll notify you about loans, new books, and more."/>
            : notifs.map(n=>(
              <div key={n.id} style={{display:"flex",gap:14,padding:"16px 20px",background:n.read?C.cream:C.white,borderBottom:`1px solid ${C.creamBorder}`,position:"relative"}}>
                {!n.read&&<div style={{position:"absolute",left:8,top:"50%",transform:"translateY(-50%)",width:5,height:5,borderRadius:"50%",background:C.gold}}/>}
                <div style={{width:44,height:44,borderRadius:14,background:n.read?C.creamMid:C.creamBorder,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:20}}>
                  {iconFor(n.type)}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:n.read?500:700,color:C.navy,fontFamily:"'DM Sans',sans-serif",marginBottom:3}}>{n.title}</div>
                  <div style={{fontSize:13,color:C.gray,lineHeight:1.55}}>{n.body}</div>
                  <div style={{fontSize:11,color:C.grayLight,marginTop:6}}>{n.time}</div>
                </div>
              </div>
            ))
          }
          <div style={{height:40}}/>
        </div>
      </div>
    </div>
  );
};

Object.assign(window,{MyLibraryScreen,RenewConfirmScreen,ReturnConfirmScreen,WishlistScreen,ReadingListsScreen,NotificationsScreen});

// Lexis Loft Library — Home, Search, Filter, Book Detail
const { useState, useRef, useEffect } = React;
const {
  C, BOOKS, NOTIFICATIONS_DATA, SAMPLE_REVIEWS,
  LLStatusBar, LLBottomNav, LLNavBar, LLBookCover, LLBookCard, LLBookCardRow,
  LLStatusBadge, LLStarRating, LLSectionHeader, LLEmptyState, LLBtn, LLInput,
  IcBell, IcScan, IcFilter, IcHeart, IcBack, IcCart, IcSearch, IcClose, IcChevR, IcBook
} = window;

const CATEGORIES = ["All","Fiction","Non-fiction","Mystery","Sci-Fi","Historical","Memoir","Literary","Fantasy","Mythology"];
const GENRES     = ["Fiction","Non-fiction","Mystery","Sci-Fi","Historical","Memoir","Literary","Fantasy","Mythology"];
const SORT_OPTS  = ["Relevance","Title A–Z","Author A–Z","Rating","Newest"];

// ─── Home ─────────────────────────────────────────────────────
const HomeScreen = ({ navigate, notifications, loans }) => {
  const [activeCat, setActiveCat] = useState("All");
  const unreadCount = (notifications||[]).filter(n=>!n.read).length;
  const filtered = activeCat==="All" ? BOOKS : BOOKS.filter(b=>b.genre===activeCat||b.category===activeCat);
  const newArrivals   = BOOKS.filter(b=>b.category==="New Arrivals");
  const bestsellers   = BOOKS.filter(b=>b.category==="Bestsellers");
  const staffPicks    = BOOKS.filter(b=>b.category==="Staff Picks");
  const onSale        = BOOKS.filter(b=>b.category==="On Sale");
  const activeLoan    = loans && loans[0];
  const activeLoanBook= activeLoan ? BOOKS.find(b=>b.id===activeLoan.bookId) : null;

  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,overflowY:"auto",overflowX:"hidden",paddingTop:50}}>
        {/* Header */}
        <div style={{background:"linear-gradient(160deg,#0F1B30 0%,#1A2B4A 100%)",padding:"24px 20px 28px",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",width:180,height:180,borderRadius:"50%",background:C.gold,opacity:.05,top:-60,right:-40,pointerEvents:"none"}}/>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:18}}>
            <div>
              <div style={{fontSize:13,color:"rgba(255,255,255,0.5)",fontFamily:"'DM Sans',sans-serif",marginBottom:3}}>Good morning,</div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"white",letterSpacing:"-0.3px"}}>Sarah Johnson</div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>navigate('scanner')} style={{width:40,height:40,borderRadius:12,background:"rgba(255,255,255,0.08)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <IcScan c="white" s={20}/>
              </button>
              <button onClick={()=>navigate('notifications')} style={{width:40,height:40,borderRadius:12,background:"rgba(255,255,255,0.08)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
                <IcBell c="white" s={20}/>
                {unreadCount>0&&<span style={{position:"absolute",top:6,right:6,width:8,height:8,borderRadius:"50%",background:"#DC2626",border:"1.5px solid #1A2B4A"}}/>}
              </button>
            </div>
          </div>
          {/* Search bar */}
          <div onClick={()=>navigate('search')} style={{background:"rgba(255,255,255,0.1)",borderRadius:14,padding:"13px 16px",display:"flex",alignItems:"center",gap:10,cursor:"pointer",border:"1px solid rgba(255,255,255,0.08)"}}>
            <IcSearch c="rgba(255,255,255,0.5)" s={18}/>
            <span style={{color:"rgba(255,255,255,0.4)",fontSize:14,fontFamily:"'DM Sans',sans-serif"}}>Search books, authors, ISBN…</span>
          </div>
        </div>

        {/* Active Loan Banner */}
        {activeLoanBook && (
          <div onClick={()=>navigate('bookDetail',{bookId:activeLoan.bookId})} style={{margin:"16px 20px 0",background:activeLoan.daysLeft<=3?"#FEF9C3":C.navyDark,borderRadius:16,padding:"14px 16px",display:"flex",gap:14,cursor:"pointer",alignItems:"center",boxShadow:"0 4px 16px rgba(0,0,0,0.18)"}}>
            <LLBookCover book={activeLoanBook} width={50} height={72}/>
            <div style={{flex:1}}>
              <div style={{fontSize:11,color:activeLoan.daysLeft<=3?"#854D0E":"rgba(255,255,255,0.5)",fontFamily:"'DM Sans',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:4}}>
                {activeLoan.daysLeft<=3?"⚠ Due Soon":"Currently Borrowed"}
              </div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:700,color:"white",marginBottom:2}}>{activeLoanBook.title}</div>
              <div style={{fontSize:12,color:"rgba(255,255,255,0.55)"}}>Due {activeLoan.dueDate} · {activeLoan.daysLeft} days left</div>
            </div>
            <IcChevR c="rgba(255,255,255,0.35)"/>
          </div>
        )}

        {/* Category Pills */}
        <div style={{padding:"16px 0 0",overflowX:"auto",display:"flex",gap:8,paddingLeft:20,paddingRight:20,WebkitOverflowScrolling:"touch"}}>
          {CATEGORIES.map(cat=>(
            <button key={cat} onClick={()=>setActiveCat(cat)} style={{flexShrink:0,padding:"8px 16px",borderRadius:100,border:activeCat===cat?`1.5px solid ${C.navy}`:`1.5px solid ${C.creamBorder}`,background:activeCat===cat?C.navy:"white",color:activeCat===cat?"white":C.gray,fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:activeCat===cat?600:400,cursor:"pointer",whiteSpace:"nowrap"}}>
              {cat}
            </button>
          ))}
        </div>

        {activeCat==="All" ? (
          <>
            {/* New Arrivals */}
            <LLSectionHeader title="New Arrivals" onSeeAll={()=>navigate('searchResults',{category:"New Arrivals"})}/>
            <div style={{display:"flex",gap:14,padding:"0 20px 4px",overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
              {newArrivals.map(b=><LLBookCard key={b.id} book={b} onPress={()=>navigate('bookDetail',{bookId:b.id})}/>)}
            </div>

            {/* Featured banner */}
            <div style={{margin:"20px 20px 0",borderRadius:20,overflow:"hidden",position:"relative",height:180,background:"linear-gradient(135deg,#2C4A7B 0%,#1A2B4A 100%)",cursor:"pointer"}} onClick={()=>navigate('bookDetail',{bookId:10})}>
              <div style={{position:"absolute",right:0,top:0,bottom:0,width:160,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
                <LLBookCover book={BOOKS.find(b=>b.id===10)} width={96} height={138}/>
              </div>
              <div style={{position:"absolute",left:0,top:0,bottom:0,right:160,padding:"24px 20px",display:"flex",flexDirection:"column",justifyContent:"center"}}>
                <div style={{fontSize:10,color:C.gold,fontFamily:"'DM Sans',sans-serif",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:6}}>Featured</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:"white",lineHeight:1.25,marginBottom:12}}>Project Hail Mary</div>
                <div style={{background:C.gold,borderRadius:8,padding:"7px 14px",width:"fit-content",fontSize:12,fontFamily:"'DM Sans',sans-serif",fontWeight:600,color:"white"}}>Borrow Free</div>
              </div>
            </div>

            {/* Bestsellers */}
            <LLSectionHeader title="Bestsellers" onSeeAll={()=>navigate('searchResults',{category:"Bestsellers"})}/>
            <div style={{display:"flex",gap:14,padding:"0 20px 4px",overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
              {bestsellers.map(b=><LLBookCard key={b.id} book={b} onPress={()=>navigate('bookDetail',{bookId:b.id})}/>)}
            </div>

            {/* Staff Picks */}
            <LLSectionHeader title="Staff Picks"/>
            {staffPicks.map(b=><LLBookCardRow key={b.id} book={b} onPress={()=>navigate('bookDetail',{bookId:b.id})}/>)}

            {/* On Sale */}
            <LLSectionHeader title="On Sale" onSeeAll={()=>navigate('searchResults',{category:"On Sale"})}/>
            <div style={{display:"flex",gap:14,padding:"0 20px 24px",overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
              {onSale.map(b=>(
                <div key={b.id} onClick={()=>navigate('bookDetail',{bookId:b.id})} style={{width:120,flexShrink:0,cursor:"pointer"}}>
                  <LLBookCover book={b} width={120} height={168}/>
                  <div style={{marginTop:8,fontSize:12,fontWeight:700,color:C.navy,fontFamily:"'Playfair Display',serif",overflow:"hidden",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{b.title}</div>
                  <div style={{fontSize:12,color:C.gold,fontWeight:700,marginTop:2}}>${b.price}</div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <LLSectionHeader title={`${activeCat} Books`}/>
            {filtered.length===0
              ? <LLEmptyState icon={<IcBook c={C.grayLight} s={32}/>} title="No books found" body={`No ${activeCat} books in the catalogue yet.`} cta="Browse all books" onCta={()=>setActiveCat("All")}/>
              : filtered.map(b=><LLBookCardRow key={b.id} book={b} onPress={()=>navigate('bookDetail',{bookId:b.id})} showPrice/>)
            }
            <div style={{height:20}}/>
          </>
        )}
        <div style={{height:100}}/>
      </div>
      <LLBottomNav activeTab="home" navigate={navigate}/>
    </div>
  );
};

// ─── Search ───────────────────────────────────────────────────
const SearchScreen = ({ navigate }) => {
  const [query, setQuery] = useState('');
  const [recent] = useState(["Matt Haig","Mystery novels","Umberto Eco","Non-fiction 2024"]);
  const inputRef = useRef(null);
  useEffect(()=>{ if(inputRef.current) inputRef.current.focus(); },[]);
  const results = query.trim() ? BOOKS.filter(b=>
    b.title.toLowerCase().includes(query.toLowerCase()) ||
    b.author.toLowerCase().includes(query.toLowerCase()) ||
    b.genre.toLowerCase().includes(query.toLowerCase())
  ) : [];
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{paddingTop:50,flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        {/* Search bar row */}
        <div style={{background:C.white,padding:"12px 16px",borderBottom:`1px solid ${C.creamBorder}`,display:"flex",gap:10,alignItems:"center"}}>
          <div style={{flex:1,position:"relative"}}>
            <div style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)"}}><IcSearch c={C.grayLight} s={17}/></div>
            <input ref={inputRef} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search books, authors, ISBN…"
              style={{width:"100%",padding:"11px 36px 11px 38px",background:"#F5F0E8",border:"none",borderRadius:12,fontSize:15,fontFamily:"'DM Sans',sans-serif",color:C.navy,outline:"none",boxSizing:"border-box"}}
            />
            {query&&<button onClick={()=>setQuery('')} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",display:"flex"}}><IcClose s={16}/></button>}
          </div>
          {query
            ? <button onClick={()=>navigate('searchResults',{query})} style={{background:C.navy,border:"none",borderRadius:12,padding:"11px 16px",color:"white",fontSize:14,fontFamily:"'DM Sans',sans-serif",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>Search</button>
            : <button onClick={()=>navigate('home')} style={{background:"none",border:"none",cursor:"pointer",color:C.gray,fontSize:14,fontFamily:"'DM Sans',sans-serif"}}>Cancel</button>
          }
        </div>

        <div style={{flex:1,overflowY:"auto"}}>
          {query.trim()==='' ? (
            <>
              {/* Trending */}
              <div style={{padding:"20px 20px 0"}}>
                <div style={{fontSize:13,color:C.grayLight,fontFamily:"'DM Sans',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>Trending</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                  {["Fiction 2024","Andy Weir","Booker Prize","Summer Reads","Sally Rooney","Historical Fiction","Book Club Picks"].map(t=>(
                    <button key={t} onClick={()=>setQuery(t)} style={{padding:"8px 14px",borderRadius:100,background:C.white,border:`1px solid ${C.creamBorder}`,color:C.navy,fontSize:13,fontFamily:"'DM Sans',sans-serif",cursor:"pointer"}}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              {/* Recent */}
              <div style={{padding:"20px 20px 0"}}>
                <div style={{fontSize:13,color:C.grayLight,fontFamily:"'DM Sans',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>Recent Searches</div>
                {recent.map(r=>(
                  <button key={r} onClick={()=>setQuery(r)} style={{display:"flex",alignItems:"center",gap:12,width:"100%",padding:"12px 0",background:"none",border:"none",borderBottom:`1px solid ${C.creamBorder}`,cursor:"pointer",textAlign:"left"}}>
                    <IcSearch c={C.grayLight} s={16}/>
                    <span style={{flex:1,fontSize:14,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>{r}</span>
                    <IcChevR/>
                  </button>
                ))}
              </div>
              {/* Browse genres */}
              <div style={{padding:"20px 20px 24px"}}>
                <div style={{fontSize:13,color:C.grayLight,fontFamily:"'DM Sans',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>Browse by Genre</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  {GENRES.map((g,i)=>{
                    const clrs=["#2C4A7B","#6B2A3A","#2A3A1A","#3A4A2A","#4A3A1A","#1A3A3A","#3A3A4A","#1A2A3A","#4A1A2A"];
                    return(
                      <div key={g} onClick={()=>navigate('searchResults',{genre:g})} style={{background:clrs[i%clrs.length],borderRadius:14,padding:"18px 16px",cursor:"pointer",position:"relative",overflow:"hidden"}}>
                        <div style={{position:"absolute",right:-10,bottom:-10,width:60,height:60,borderRadius:"50%",background:"rgba(255,255,255,0.06)"}}/>
                        <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:"white"}}>{g}</div>
                        <div style={{fontSize:11,color:"rgba(255,255,255,0.5)",marginTop:3}}>{BOOKS.filter(b=>b.genre===g).length} titles</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              {results.length===0 ? (
                <LLEmptyState icon={<IcSearch c={C.grayLight} s={28}/>} title="No results found" body={`No books matched "${query}". Try a different term or browse by genre.`} cta="Clear search" onCta={()=>setQuery('')}/>
              ) : (
                <>
                  <div style={{padding:"14px 20px 6px",fontSize:13,color:C.gray,fontFamily:"'DM Sans',sans-serif"}}>{results.length} result{results.length!==1?"s":""} for "{query}"</div>
                  {results.map(b=><LLBookCardRow key={b.id} book={b} onPress={()=>navigate('bookDetail',{bookId:b.id})} showPrice/>)}
                  <div style={{height:80}}/>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Search Results ───────────────────────────────────────────
const SearchResultsScreen = ({ navigate, params }) => {
  const { query="", genre="", category="" } = params||{};
  const [sortBy, setSortBy] = useState("Relevance");
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeGenres, setActiveGenres] = useState(genre?[genre]:[]);
  const [availOnly, setAvailOnly] = useState(false);
  const [purchasable, setPurchasable] = useState(false);
  const toggleGenre = g => setActiveGenres(prev=>prev.includes(g)?prev.filter(x=>x!==g):[...prev,g]);

  let results = BOOKS;
  if (query) results = results.filter(b=>b.title.toLowerCase().includes(query.toLowerCase())||b.author.toLowerCase().includes(query.toLowerCase())||b.genre.toLowerCase().includes(query.toLowerCase()));
  if (category) results = results.filter(b=>b.category===category);
  if (activeGenres.length>0) results = results.filter(b=>activeGenres.includes(b.genre));
  if (availOnly) results = results.filter(b=>b.available);
  if (purchasable) results = results.filter(b=>b.purchasable);
  if (sortBy==="Title A–Z") results=[...results].sort((a,b)=>a.title.localeCompare(b.title));
  else if (sortBy==="Author A–Z") results=[...results].sort((a,b)=>a.author.localeCompare(b.author));
  else if (sortBy==="Rating") results=[...results].sort((a,b)=>b.rating-a.rating);
  else if (sortBy==="Newest") results=[...results].sort((a,b)=>b.year-a.year);

  const title = query?`"${query}"`:category||genre||"All Books";

  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{paddingTop:50,flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <LLNavBar title={title} onBack={()=>navigate('search')}
          rightEl={
            <button onClick={()=>setFilterOpen(true)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:4,color:C.navy,fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:500}}>
              <IcFilter/> Filter
            </button>
          }
        />
        {/* Sort bar */}
        <div style={{background:C.white,padding:"10px 16px",borderBottom:`1px solid ${C.creamBorder}`,display:"flex",gap:6,alignItems:"center",overflowX:"auto"}}>
          <span style={{fontSize:12,color:C.grayLight,flexShrink:0,fontFamily:"'DM Sans',sans-serif"}}>Sort:</span>
          {SORT_OPTS.map(o=>(
            <button key={o} onClick={()=>setSortBy(o)} style={{flexShrink:0,padding:"6px 12px",borderRadius:100,border:sortBy===o?`1.5px solid ${C.navy}`:`1px solid ${C.creamBorder}`,background:sortBy===o?C.navy:"white",color:sortBy===o?"white":C.gray,fontSize:12,fontFamily:"'DM Sans',sans-serif",fontWeight:sortBy===o?600:400,cursor:"pointer"}}>
              {o}
            </button>
          ))}
        </div>
        {/* Active filters */}
        {(activeGenres.length>0||availOnly||purchasable)&&(
          <div style={{padding:"8px 16px",background:C.creamMid,display:"flex",gap:6,alignItems:"center",overflowX:"auto",flexWrap:"wrap"}}>
            {activeGenres.map(g=>(
              <span key={g} style={{background:C.navy,color:"white",borderRadius:100,padding:"4px 10px",fontSize:11,fontFamily:"'DM Sans',sans-serif",fontWeight:600,display:"flex",alignItems:"center",gap:5,cursor:"pointer"}} onClick={()=>toggleGenre(g)}>
                {g}<span>×</span>
              </span>
            ))}
            {availOnly&&<span style={{background:C.greenBg,color:C.green,borderRadius:100,padding:"4px 10px",fontSize:11,fontFamily:"'DM Sans',sans-serif",fontWeight:600,cursor:"pointer"}} onClick={()=>setAvailOnly(false)}>Available ×</span>}
            {purchasable&&<span style={{background:"#FFF7ED",color:"#9A3412",borderRadius:100,padding:"4px 10px",fontSize:11,fontFamily:"'DM Sans',sans-serif",fontWeight:600,cursor:"pointer"}} onClick={()=>setPurchasable(false)}>Purchasable ×</span>}
          </div>
        )}
        <div style={{flex:1,overflowY:"auto"}}>
          <div style={{padding:"10px 20px 8px",fontSize:12,color:C.grayLight,fontFamily:"'DM Sans',sans-serif"}}>{results.length} book{results.length!==1?"s":""}</div>
          {results.length===0
            ? <LLEmptyState icon={<IcSearch c={C.grayLight} s={28}/>} title="No books match your filters" body="Try removing some filters to see more results." cta="Clear all filters" onCta={()=>{setActiveGenres([]);setAvailOnly(false);setPurchasable(false);}}/>
            : results.map(b=><LLBookCardRow key={b.id} book={b} onPress={()=>navigate('bookDetail',{bookId:b.id})} showPrice/>)
          }
          <div style={{height:40}}/>
        </div>
      </div>

      {/* Filter Sheet */}
      {filterOpen&&(
        <div style={{position:"absolute",inset:0,zIndex:100}}>
          <div onClick={()=>setFilterOpen(false)} style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.45)"}}/>
          <div style={{position:"absolute",bottom:0,left:0,right:0,background:C.cream,borderRadius:"20px 20px 0 0",padding:"24px 20px 48px",maxHeight:"80%",overflowY:"auto"}}>
            <div style={{width:40,height:4,borderRadius:2,background:C.creamBorder,margin:"0 auto 20px"}}/>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
              <span style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:C.navy}}>Filters</span>
              <button onClick={()=>{setActiveGenres([]);setAvailOnly(false);setPurchasable(false);}} style={{background:"none",border:"none",cursor:"pointer",color:C.gold,fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>Clear all</button>
            </div>
            <div style={{fontSize:13,fontWeight:600,color:C.navy,marginBottom:10,fontFamily:"'DM Sans',sans-serif"}}>Genre</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:20}}>
              {GENRES.map(g=>(
                <button key={g} onClick={()=>toggleGenre(g)} style={{padding:"7px 14px",borderRadius:100,border:activeGenres.includes(g)?`1.5px solid ${C.navy}`:`1px solid ${C.creamBorder}`,background:activeGenres.includes(g)?C.navy:"white",color:activeGenres.includes(g)?"white":C.gray,fontSize:13,fontFamily:"'DM Sans',sans-serif",cursor:"pointer"}}>
                  {g}
                </button>
              ))}
            </div>
            <div style={{fontSize:13,fontWeight:600,color:C.navy,marginBottom:10,fontFamily:"'DM Sans',sans-serif"}}>Availability</div>
            {[{label:"Available now",val:availOnly,set:setAvailOnly},{label:"Purchasable",val:purchasable,set:setPurchasable}].map(({label,val,set})=>(
              <div key={label} onClick={()=>set(v=>!v)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 0",borderBottom:`1px solid ${C.creamBorder}`,cursor:"pointer"}}>
                <span style={{fontSize:14,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>{label}</span>
                <div style={{width:44,height:26,borderRadius:13,background:val?C.navy:C.creamBorder,position:"relative",transition:"background 0.2s"}}>
                  <div style={{position:"absolute",top:3,left:val?20:3,width:20,height:20,borderRadius:10,background:"white",transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.18)"}}/>
                </div>
              </div>
            ))}
            <div style={{marginTop:24}}>
              <button onClick={()=>setFilterOpen(false)} style={{width:"100%",padding:"15px",background:C.navy,color:"white",border:"none",borderRadius:14,fontSize:16,fontFamily:"'DM Sans',sans-serif",fontWeight:600,cursor:"pointer"}}>
                Show {results.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Book Detail ──────────────────────────────────────────────
const BookDetailScreen = ({ navigate, params, loans, holds, wishlist, toggleWishlist, addToCart, borrowBook, placeHold, cart }) => {
  const { bookId } = params||{};
  const book = BOOKS.find(b=>b.id===bookId)||BOOKS[0];
  const [showFullSynopsis, setShowFullSynopsis] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [scrolled, setScrolled] = useState(false);
  const isWishlisted = (wishlist||[]).includes(book.id);
  const isBorrowed = (loans||[]).some(l=>l.bookId===book.id);
  const isOnHold   = (holds||[]).some(h=>h.bookId===book.id);
  const inCart     = (cart||[]).some(c=>c.bookId===book.id);
  const loan       = (loans||[]).find(l=>l.bookId===book.id);

  const handleScroll = e => setScrolled(e.target.scrollTop > 60);

  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:C.cream}}>
      <LLStatusBar/>
      <div style={{flex:1,overflowY:"auto",paddingTop:50}} onScroll={handleScroll}>
        {/* Hero */}
        <div style={{background:`linear-gradient(180deg,${book.coverBg} 0%,${book.coverBg}BB 80%,${C.cream} 100%)`,padding:"24px 24px 32px",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.18)"}}/>
          {/* Navbar */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24,position:"relative",zIndex:2}}>
            <button onClick={()=>navigate(-1)} style={{width:38,height:38,borderRadius:12,background:"rgba(255,255,255,0.15)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <IcBack c="white"/>
            </button>
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>toggleWishlist&&toggleWishlist(book.id)} style={{width:38,height:38,borderRadius:12,background:"rgba(255,255,255,0.15)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <IcHeart c="white" s={20} filled={isWishlisted}/>
              </button>
              {book.purchasable&&(
                <button onClick={()=>{addToCart&&addToCart(book.id);}} style={{width:38,height:38,borderRadius:12,background:"rgba(255,255,255,0.15)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
                  <IcCart c="white" s={20}/>
                  {inCart&&<span style={{position:"absolute",top:4,right:4,width:8,height:8,borderRadius:"50%",background:C.gold}}/>}
                </button>
              )}
            </div>
          </div>
          {/* Cover + meta */}
          <div style={{display:"flex",gap:20,position:"relative",zIndex:2}}>
            <div style={{flexShrink:0}}>
              <LLBookCover book={book} width={120} height={175}/>
            </div>
            <div style={{flex:1,display:"flex",flexDirection:"column",gap:8,justifyContent:"center"}}>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.65)",fontFamily:"'DM Sans',sans-serif",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.1em"}}>{book.genre}</div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"white",lineHeight:1.2}}>{book.title}</div>
              <div style={{fontSize:14,color:"rgba(255,255,255,0.75)",fontStyle:"italic"}}>{book.author}</div>
              <LLStarRating rating={book.rating} count={book.reviews} size="sm"/>
              <LLStatusBadge status={isBorrowed?"borrowed":isOnHold?"held":book.available?"available":"unavailable"}/>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div style={{padding:"16px 20px",background:C.white,display:"flex",flexDirection:"column",gap:10,borderBottom:`1px solid ${C.creamBorder}`}}>
          {isBorrowed ? (
            <div style={{background:C.greenBg,borderRadius:14,padding:"14px 18px"}}>
              <div style={{fontSize:13,fontWeight:700,color:C.green,fontFamily:"'DM Sans',sans-serif",marginBottom:2}}>Currently Borrowed</div>
              <div style={{fontSize:12,color:C.green,fontFamily:"'DM Sans',sans-serif"}}>Due {loan?.dueDate} · {loan?.daysLeft} days remaining</div>
            </div>
          ) : isOnHold ? (
            <div style={{background:C.blueBg,borderRadius:14,padding:"14px 18px"}}>
              <div style={{fontSize:13,fontWeight:700,color:C.blue,fontFamily:"'DM Sans',sans-serif",marginBottom:2}}>On Hold</div>
              <div style={{fontSize:12,color:C.blue,fontFamily:"'DM Sans',sans-serif"}}>You're in the waitlist. We'll notify you when it's ready.</div>
            </div>
          ) : book.available ? (
            <LLBtn label="Borrow Book — Free" onPress={()=>navigate('borrowConfirm',{bookId:book.id})} variant="primary"/>
          ) : (
            <LLBtn label="Reserve Book — Join Waitlist" onPress={()=>navigate('holdConfirm',{bookId:book.id})} variant="outline"/>
          )}
          {book.purchasable && !inCart && (
            <LLBtn label={`Buy Now — $${book.price}`} onPress={()=>navigate('cart',{addBookId:book.id})} variant="gold"/>
          )}
          {book.purchasable && inCart && (
            <LLBtn label="View Cart" onPress={()=>navigate('cart',{})} variant="outlineGold"/>
          )}
        </div>

        {/* Tabs */}
        <div style={{display:"flex",background:C.white,borderBottom:`1px solid ${C.creamBorder}`}}>
          {["details","reviews"].map(t=>(
            <button key={t} onClick={()=>setActiveTab(t)} style={{flex:1,padding:"13px",background:"none",border:"none",borderBottom:activeTab===t?`2px solid ${C.navy}`:"2px solid transparent",cursor:"pointer",fontSize:14,fontFamily:"'DM Sans',sans-serif",fontWeight:activeTab===t?600:400,color:activeTab===t?C.navy:C.gray,textTransform:"capitalize"}}>
              {t}
            </button>
          ))}
        </div>

        {activeTab==="details" ? (
          <div style={{padding:"20px"}}>
            {/* Synopsis */}
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:C.navy,marginBottom:10}}>Synopsis</div>
            <div style={{fontSize:14,color:C.gray,lineHeight:1.75,overflow:showFullSynopsis?"visible":"hidden",display:"-webkit-box",WebkitLineClamp:showFullSynopsis?undefined:5,WebkitBoxOrient:"vertical"}}>
              {book.synopsis}
            </div>
            <button onClick={()=>setShowFullSynopsis(v=>!v)} style={{background:"none",border:"none",cursor:"pointer",color:C.gold,fontSize:13,fontFamily:"'DM Sans',sans-serif",fontWeight:600,padding:"8px 0"}}>
              {showFullSynopsis?"Show less":"Read more"}
            </button>
            {/* Details grid */}
            <div style={{marginTop:16,background:C.white,borderRadius:16,border:`1px solid ${C.creamBorder}`,overflow:"hidden"}}>
              {[
                ["Pages", book.pages],["Year", book.year],["Language", book.language],
                ["Format", book.format],["ISBN", book.isbn],["Genre", book.genre],
              ].map(([k,v],i)=>(
                <div key={k} style={{display:"flex",padding:"12px 16px",borderBottom:i<5?`1px solid ${C.creamBorder}`:"none"}}>
                  <span style={{width:100,fontSize:13,color:C.grayLight,fontFamily:"'DM Sans',sans-serif",flexShrink:0}}>{k}</span>
                  <span style={{fontSize:13,color:C.navy,fontFamily:"'DM Sans',sans-serif",fontWeight:500}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{padding:"20px"}}>
            <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20}}>
              <div style={{textAlign:"center"}}>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:42,fontWeight:700,color:C.navy,lineHeight:1}}>{book.rating}</div>
                <LLStarRating rating={book.rating} size="lg"/>
                <div style={{fontSize:12,color:C.gray,marginTop:4}}>{book.reviews.toLocaleString()} reviews</div>
              </div>
              <div style={{flex:1}}>
                {[5,4,3,2,1].map(s=>(
                  <div key={s} style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
                    <span style={{fontSize:11,color:C.gray,width:8}}>{s}</span>
                    <div style={{flex:1,height:4,borderRadius:2,background:C.creamBorder,overflow:"hidden"}}>
                      <div style={{height:"100%",borderRadius:2,background:C.gold,width:s===5?"68%":s===4?"22%":s===3?"7%":s===2?"2%":"1%"}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {SAMPLE_REVIEWS.map((r,i)=>(
              <div key={i} style={{padding:"16px 0",borderBottom:`1px solid ${C.creamBorder}`}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <span style={{fontSize:13,fontWeight:600,color:C.navy,fontFamily:"'DM Sans',sans-serif"}}>{r.user}</span>
                  <span style={{fontSize:12,color:C.grayLight}}>{r.date}</span>
                </div>
                <LLStarRating rating={r.rating}/>
                <div style={{fontSize:13,color:C.gray,lineHeight:1.65,marginTop:6}}>{r.text}</div>
              </div>
            ))}
          </div>
        )}
        <div style={{height:40}}/>
      </div>
    </div>
  );
};

Object.assign(window,{HomeScreen,SearchScreen,SearchResultsScreen,BookDetailScreen});

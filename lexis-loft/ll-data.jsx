// Lexis Loft Library — Book Data & App Constants

const BOOKS = [
  { id:1,  title:"The Midnight Library",          author:"Matt Haig",              genre:"Fiction",     available:true,  coverBg:"#2C4A7B", coverAccent:"#7BA7D4", price:12.99, rating:4.7, reviews:2841,  pages:304, year:2020, language:"English", isbn:"978-0-525-55947-4", format:"Digital & Physical", purchasable:true,  synopsis:"Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices. Would you have done anything differently, if you had the chance to undo your regrets?", category:"New Arrivals" },
  { id:2,  title:"Tomorrow, and Tomorrow",         author:"Gabrielle Zevin",        genre:"Fiction",     available:false, coverBg:"#6B2A3A", coverAccent:"#D4879A", price:14.99, rating:4.6, reviews:3120,  pages:480, year:2022, language:"English", isbn:"978-0-593-32105-2", format:"Digital",           purchasable:true,  synopsis:"Sam Masur exits a subway car in Grand Central Terminal and is greeted unexpectedly by his friend Sadie Green. They are almost-strangers, then friends again — a relationship that spans decades of creativity, competition, and love.", category:"Bestsellers" },
  { id:3,  title:"The Name of the Rose",           author:"Umberto Eco",            genre:"Mystery",     available:true,  coverBg:"#2A3A1A", coverAccent:"#8AB87A", price:11.99, rating:4.8, reviews:5432,  pages:512, year:1980, language:"English", isbn:"978-0-15-144647-6", format:"Physical",          purchasable:true,  synopsis:"The year is 1327. Franciscans in an Italian abbey are suspected of heresy. Brother William of Baskerville arrives to investigate. When seven bizarre deaths overshadow his mission, William draws on his intellect to uncover the truth.", category:"Staff Picks" },
  { id:4,  title:"Lessons in Chemistry",           author:"Bonnie Garmus",          genre:"Fiction",     available:true,  coverBg:"#3A4A2A", coverAccent:"#BACA8A", price:13.99, rating:4.5, reviews:4210,  pages:400, year:2022, language:"English", isbn:"978-0-385-54735-1", format:"Digital & Physical", purchasable:true,  synopsis:"Chemist Elizabeth Zott is not your average woman. In fact, Elizabeth would be the first to point out there is no such thing as an average woman. But it is the 1960s and her all-male team takes a very unscientific view of equality.", category:"Bestsellers" },
  { id:5,  title:"Demon Copperhead",               author:"Barbara Kingsolver",     genre:"Literary",    available:false, coverBg:"#3A2A4A", coverAccent:"#9A8ACA", price:16.99, rating:4.4, reviews:1890,  pages:560, year:2022, language:"English", isbn:"978-0-06-325384-5", format:"Digital",           purchasable:true,  synopsis:"Set in the mountains of southern Appalachia, this Pulitzer Prize-winning novel tells the story of a boy born to a single mother in a trailer, in a rural county with few resources and many dangers.", category:"Staff Picks" },
  { id:6,  title:"The 48 Laws of Power",           author:"Robert Greene",          genre:"Non-fiction", available:true,  coverBg:"#1A1A1A", coverAccent:"#C4963A", price:15.99, rating:4.3, reviews:8760,  pages:452, year:1998, language:"English", isbn:"978-0-670-88146-5", format:"Digital & Physical", purchasable:true,  synopsis:"Amoral, cunning, and instructive, this multi-million-copy bestseller is the definitive manual for anyone interested in gaining, observing, or defending against ultimate control.", category:"Bestsellers" },
  { id:7,  title:"Pachinko",                       author:"Min Jin Lee",            genre:"Historical",  available:true,  coverBg:"#4A3A1A", coverAccent:"#D4B87A", price:13.99, rating:4.7, reviews:6341,  pages:496, year:2017, language:"English", isbn:"978-1-4555-6483-4", format:"Digital & Physical", purchasable:true,  synopsis:"In the early 1900s, teenaged Sunja falls for a wealthy stranger in Busan. He promises her the world, but when she discovers she is pregnant and he is married, she refuses to be his mistress.", category:"New Arrivals" },
  { id:8,  title:"Where the Crawdads Sing",        author:"Delia Owens",           genre:"Mystery",     available:false, coverBg:"#1A3A3A", coverAccent:"#7ACACA", price:12.99, rating:4.6, reviews:9210,  pages:384, year:2018, language:"English", isbn:"978-0-7352-1909-0", format:"Digital",           purchasable:false, synopsis:"For years, rumors of the Marsh Girl haunted Barkley Cove. Kya Clark is barefoot and wild; unfit for polite society. In late 1969, when Chase Andrews is found dead, the locals immediately suspect her.", category:"Bestsellers" },
  { id:9,  title:"Educated",                       author:"Tara Westover",          genre:"Memoir",      available:true,  coverBg:"#3A3A4A", coverAccent:"#9A9ACA", price:14.99, rating:4.8, reviews:11203, pages:352, year:2018, language:"English", isbn:"978-0-399-59050-4", format:"Digital & Physical", purchasable:true,  synopsis:"Born to survivalists in the mountains of Idaho, Tara Westover was seventeen the first time she set foot in a classroom. Her family was so isolated that no one ensured the children received an education.", category:"Staff Picks" },
  { id:10, title:"Project Hail Mary",              author:"Andy Weir",              genre:"Sci-Fi",      available:true,  coverBg:"#0A1A3A", coverAccent:"#4A7AC4", price:14.99, rating:4.9, reviews:7432,  pages:480, year:2021, language:"English", isbn:"978-0-593-13520-4", format:"Digital",           purchasable:true,  synopsis:"Ryland Grace is the sole survivor on a desperate, last-chance mission. If he fails, humanity and the Earth itself will perish. Except right now, he cannot even remember his own name.", category:"New Arrivals" },
  { id:11, title:"The Song of Achilles",           author:"Madeline Miller",        genre:"Mythology",   available:true,  coverBg:"#4A1A2A", coverAccent:"#C47A8A", price:11.99, rating:4.7, reviews:8901,  pages:416, year:2012, language:"English", isbn:"978-0-06-220802-3", format:"Digital & Physical", purchasable:true,  synopsis:"Patroclus, an awkward young prince, has been exiled to the court of King Peleus. By all rights his path should never cross with perfect Achilles — but Achilles takes the shamed prince as his companion.", category:"Staff Picks" },
  { id:12, title:"Station Eleven",                 author:"Emily St. John Mandel",  genre:"Sci-Fi",      available:false, coverBg:"#1A3A2A", coverAccent:"#7AC47A", price:12.99, rating:4.5, reviews:4320,  pages:352, year:2014, language:"English", isbn:"978-0-385-35330-4", format:"Digital",           purchasable:true,  synopsis:"The Georgia Flu explodes over the surface of the earth like a neutron bomb. News reports put the mortality rate at over ninety-nine percent, and the world as we know it begins to collapse.", category:"New Arrivals" },
  { id:13, title:"Anxious People",                 author:"Fredrik Backman",        genre:"Fiction",     available:true,  coverBg:"#2A3A4A", coverAccent:"#7AA4CA", price:13.99, rating:4.6, reviews:5210,  pages:352, year:2019, language:"English", isbn:"978-1-5011-8090-9", format:"Digital & Physical", purchasable:true,  synopsis:"Looking at real estate was not something a bank robber had planned on the day of the robbery. Yet here they are, trapped in a condo viewing with strangers, one of whom brought a rabbit.", category:"On Sale" },
  { id:14, title:"Piranesi",                       author:"Susanna Clarke",         genre:"Fantasy",     available:true,  coverBg:"#1A2A3A", coverAccent:"#6A9AB8", price:10.99, rating:4.7, reviews:6780,  pages:272, year:2020, language:"English", isbn:"978-1-63557-633-3", format:"Digital",           purchasable:true,  synopsis:"Piranesi's house is no ordinary building: its rooms are infinite, its corridors endless, its walls lined with thousands of statues. He lives here alone, with only the tides for company.", category:"On Sale" },
  { id:15, title:"Normal People",                  author:"Sally Rooney",           genre:"Fiction",     available:true,  coverBg:"#2A2A3A", coverAccent:"#9A9ACA", price:12.99, rating:4.4, reviews:7890,  pages:288, year:2018, language:"English", isbn:"978-0-571-33483-5", format:"Digital & Physical", purchasable:true,  synopsis:"Connell and Marianne grew up in the same small town but the similarities end there. At school Connell is popular and well liked, while Marianne is a loner. When the two strike up a conversation, something life-changing begins.", category:"On Sale" },
];

const INITIAL_LOANS = [
  { bookId:1, borrowedDate:"May 15, 2024", dueDate:"Jun 15, 2024", daysLeft:3 },
];
const INITIAL_HOLDS = [
  { bookId:8, holdDate:"May 10, 2024", status:"available", position:null, expiresIn:3 },
  { bookId:2, holdDate:"May 20, 2024", status:"waiting",   position:4,    expiresIn:null },
];
const INITIAL_WISHLIST        = [3, 6, 10];
const INITIAL_RECENTLY_VIEWED = [1, 4, 7, 11, 14, 3];
const INITIAL_PURCHASE_HISTORY = [
  { orderId:"LX-2024-0891", date:"May 18, 2024", total:13.99, status:"completed", items:[{ bookId:7,  price:13.99 }] },
  { orderId:"LX-2024-0763", date:"Apr 22, 2024", total:27.98, status:"completed", items:[{ bookId:9,  price:13.99 }, { bookId:11, price:13.99 }] },
  { orderId:"LX-2024-0541", date:"Mar 8,  2024", total:11.99, status:"completed", items:[{ bookId:3,  price:11.99 }] },
];
const LL_READING_LISTS = [
  { id:1, name:"2024 Reading Goals",     bookIds:[1,3,7,9],    createdAt:"Jan 2024" },
  { id:2, name:"Mystery & Thrillers",    bookIds:[3,8,14],     createdAt:"Mar 2024" },
  { id:3, name:"Staff Recommendations",  bookIds:[4,5,11,13],  createdAt:"Apr 2024" },
];
const NOTIFICATIONS_DATA = [
  { id:1, type:"due",     title:"Loan Due Tomorrow",          body:"The Midnight Library is due in 1 day. Return or renew to avoid late fees.",              time:"10m ago", read:false },
  { id:2, type:"arrival", title:"New Arrivals This Week",     body:"Project Hail Mary and 12 more titles added to the catalogue today.",                    time:"2h ago",  read:false },
  { id:3, type:"order",   title:"Order Confirmed",            body:"Your purchase of Pachinko has been confirmed. Order #LX-2024-0891.",                     time:"1d ago",  read:true  },
  { id:4, type:"promo",   title:"Weekend Sale — 30% Off",     body:"Special offer on selected titles. Browse on-sale books now.",                            time:"2d ago",  read:true  },
  { id:5, type:"hold",    title:"Hold Now Available",         body:"Where the Crawdads Sing is now available. You have 3 days to borrow it.",                time:"3d ago",  read:true  },
];
const FAQS = [
  { q:"How do I borrow a digital book?",       a:"Find a book and tap \"Borrow Book\". It appears in My Library under Active Loans for 21 days." },
  { q:"How long can I borrow for?",            a:"Digital loans last 21 days. You can request a renewal before the due date if no holds are pending." },
  { q:"How do holds work?",                    a:"If a book is unavailable, tap \"Reserve Book\". You'll join a waitlist and be notified when it is your turn." },
  { q:"Can I buy books through the app?",      a:"Yes. Tap \"Buy Now\" on any book detail page. Payments are processed via Stripe and appear in Order History." },
  { q:"How do I scan physical books?",         a:"Open the Scanner from the Home screen. Point your camera at any barcode or QR code on a library book." },
  { q:"Does the app work offline?",            a:"You can browse Recently Viewed and Saved Reading Lists offline. Borrowing, buying, and searching require internet." },
  { q:"How do I manage notifications?",        a:"Go to Account → Settings → Notifications to manage push and email preferences." },
];
const SAMPLE_REVIEWS = [
  { user:"James R.",  rating:5, date:"Apr 2024", text:"One of the most moving books I have read. Changed how I think about life and choices." },
  { user:"Priya K.",  rating:4, date:"Mar 2024", text:"Beautifully written with a fascinating premise. The middle drags slightly but the ending is perfect." },
  { user:"Tom W.",    rating:5, date:"Feb 2024", text:"Absolutely brilliant. Cannot recommend it enough to anyone going through a difficult time." },
];

Object.assign(window, {
  BOOKS, INITIAL_LOANS, INITIAL_HOLDS, INITIAL_WISHLIST,
  INITIAL_RECENTLY_VIEWED, INITIAL_PURCHASE_HISTORY, LL_READING_LISTS,
  NOTIFICATIONS_DATA, FAQS, SAMPLE_REVIEWS,
});

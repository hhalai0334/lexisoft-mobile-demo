// Lexis Loft Library — Main App Router & State
const { useState, useCallback } = React;
const {
  C, INITIAL_LOANS, INITIAL_HOLDS, INITIAL_WISHLIST, INITIAL_RECENTLY_VIEWED,
  SplashScreen, OnboardingScreen, LoginScreen, RegisterScreen, ForgotPasswordScreen,
  HomeScreen, SearchScreen, SearchResultsScreen, BookDetailScreen,
  BorrowConfirmScreen, HoldConfirmScreen, CartScreen, CheckoutScreen, OrderConfirmScreen,
  MyLibraryScreen, RenewConfirmScreen, ReturnConfirmScreen, WishlistScreen,
  ReadingListsScreen, NotificationsScreen,
  AccountScreen, EditProfileScreen, OrderHistoryScreen, SettingsScreen,
  ScannerScreen, HelpScreen, OrderDetailScreen, LegalScreen,
  NOTIFICATIONS_DATA,
} = window;

const LLApp = () => {
  // ── Navigation stack ──────────────────────────────────────
  const [stack, setStack] = useState([{ screen: 'splash' }]);
  const current = stack[stack.length - 1];

  const navigate = useCallback((screen, params) => {
    if (screen === -1) {
      setStack(s => s.length > 1 ? s.slice(0, -1) : s);
      return;
    }
    // Tab switches clear the stack above root
    const tabScreens = ['home','search','myLibrary','wishlist','account'];
    if (tabScreens.includes(screen)) {
      setStack([{ screen, params }]);
      return;
    }
    setStack(s => [...s, { screen, params }]);
  }, []);

  // Expose to quick-nav buttons
  React.useEffect(() => { window.__llNavigate = navigate; }, [navigate]);

  // ── Global state ──────────────────────────────────────────
  const [loans,         setLoans]         = useState(INITIAL_LOANS);
  const [holds,         setHolds]         = useState(INITIAL_HOLDS);
  const [wishlist,      setWishlist]       = useState(INITIAL_WISHLIST);
  const [cart,          setCart]           = useState([]);
  const [notifications, setNotifications] = useState(NOTIFICATIONS_DATA);
  const [purchasedBooks,setPurchasedBooks] = useState([7,9,11]);

  const borrowBook  = (bookId) => {
    if (!loans.some(l => l.bookId === bookId)) {
      const due = new Date(Date.now() + 21 * 86400000);
      setLoans(prev => [...prev, {
        bookId,
        borrowedDate: new Date().toLocaleDateString('en-GB', {day:'numeric',month:'long',year:'numeric'}),
        dueDate: due.toLocaleDateString('en-GB', {day:'numeric',month:'long',year:'numeric'}),
        daysLeft: 21,
      }]);
    }
    // Remove from holds if present
    setHolds(prev => prev.filter(h => h.bookId !== bookId));
  };

  const placeHold   = (bookId) => {
    if (!holds.some(h => h.bookId === bookId)) {
      setHolds(prev => [...prev, {
        bookId,
        holdDate: new Date().toLocaleDateString('en-GB', {day:'numeric',month:'long',year:'numeric'}),
        status: 'waiting',
        position: Math.floor(Math.random() * 6) + 2,
        expiresIn: null,
      }]);
    }
  };

  const returnBook  = (bookId) => setLoans(prev => prev.filter(l => l.bookId !== bookId));

  const toggleWishlist = (bookId) => setWishlist(prev =>
    prev.includes(bookId) ? prev.filter(id => id !== bookId) : [...prev, bookId]
  );

  const addToCart   = (bookId) => {
    if (!cart.some(c => c.bookId === bookId)) {
      const book = window.BOOKS.find(b => b.id === bookId);
      setCart(prev => [...prev, { bookId, price: book?.price || 0 }]);
    }
  };

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  // ── Shared props ──────────────────────────────────────────
  const sharedProps = {
    navigate, loans, holds, wishlist, cart, notifications, purchasedBooks,
    borrowBook, placeHold, returnBook, toggleWishlist, addToCart, markAllRead,
    setCart,
  };

  // ── Screen map ────────────────────────────────────────────
  const renderScreen = () => {
    const { screen, params } = current;
    const p = { ...sharedProps, params };
    switch (screen) {
      case 'splash':           return <SplashScreen          {...p}/>;
      case 'onboarding':       return <OnboardingScreen       {...p}/>;
      case 'login':            return <LoginScreen            {...p}/>;
      case 'register':         return <RegisterScreen         {...p}/>;
      case 'forgotPassword':   return <ForgotPasswordScreen   {...p}/>;
      case 'home':             return <HomeScreen             {...p}/>;
      case 'search':           return <SearchScreen           {...p}/>;
      case 'searchResults':    return <SearchResultsScreen    {...p}/>;
      case 'bookDetail':       return <BookDetailScreen       {...p}/>;
      case 'borrowConfirm':    return <BorrowConfirmScreen    {...p}/>;
      case 'holdConfirm':      return <HoldConfirmScreen      {...p}/>;
      case 'cart':             return <CartScreen             {...p}/>;
      case 'checkout':         return <CheckoutScreen         {...p}/>;
      case 'orderConfirm':     return <OrderConfirmScreen     {...p}/>;
      case 'myLibrary':        return <MyLibraryScreen        {...p}/>;
      case 'renewConfirm':     return <RenewConfirmScreen     {...p}/>;
      case 'returnConfirm':    return <ReturnConfirmScreen    {...p}/>;
      case 'wishlist':         return <WishlistScreen         {...p}/>;
      case 'readingLists':     return <ReadingListsScreen     {...p}/>;
      case 'notifications':    return <NotificationsScreen    {...p}/>;
      case 'account':          return <AccountScreen          {...p}/>;
      case 'editProfile':      return <EditProfileScreen      {...p}/>;
      case 'orderHistory':     return <OrderHistoryScreen     {...p}/>;
      case 'orderDetail':      return <OrderDetailScreen      {...p}/>;
      case 'settings':         return <SettingsScreen         {...p}/>;
      case 'scanner':          return <ScannerScreen          {...p}/>;
      case 'help':             return <HelpScreen             {...p}/>;
      case 'terms':            return <LegalScreen            {...p}/>;
      case 'privacy':          return <LegalScreen            {...p} params={{type:"privacy"}}/>;
      default:                 return <HomeScreen             {...p}/>;
    }
  };

  return (
    <div style={{
      width: '100%', height: '100%',
      position: 'relative', overflow: 'hidden',
      background: C.cream, fontFamily: "'DM Sans', sans-serif",
    }}>
      {renderScreen()}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('app-root')).render(<LLApp/>);

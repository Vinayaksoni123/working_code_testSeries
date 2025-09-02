



// import { useState, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import {
//   Menu, X, BookOpen, LogOut, Settings, Users,
//   Home, TrendingUp, Info, ChevronDown, User
// } from "lucide-react";
// import { useAuth } from "@/hooks/useAuth";
// import { supabase } from "@/integrations/supabase/client";
// import { motion, AnimatePresence } from "framer-motion";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [userRole, setUserRole] = useState<string | null>(null);
//   const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
//   const { user, signOut } = useAuth();
//   const location = useLocation();

//   useEffect(() => {
//     if (user) {
//       fetchUserRole();
//     } else {
//       setUserRole(null);
//     }
//   }, [user]);

//   const fetchUserRole = async () => {
//     if (!user) return;
    
//     const { data, error } = await supabase
//       .from('profiles')
//       .select('role')
//       .eq('user_id', user.id)
//       .single();

//     if (error) {
//       console.error('Error fetching user role:', error);
//       return;
//     }

//     setUserRole(data.role);
//   };

//   const handleSignOut = async () => {
//     await signOut();
//     setIsMenuOpen(false);
//     setIsUserDropdownOpen(false);
//   };

//   // Navigation links
//   const baseNavLinks = [
//     { path: "/", label: "Home", icon: Home },
//     { path: "/test-series", label: "Test Series", icon: BookOpen },
//     { path: "/about", label: "About", icon: Info }
//   ];

//   // Add "My Progress" link only for logged-in users
//   const navLinks = user 
//     ? [...baseNavLinks, { path: "/progress", label: "My Progress", icon: TrendingUp }]
//     : baseNavLinks;

//   const isActive = (path: string) => location.pathname === path;

//   return (
//     <nav className="bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm w-full">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <Link to="/" className="flex items-center group">
//             <div className="hidden md:flex items-center gap-2">
//               <motion.div 
//                 whileHover={{ scale: 1.05 }}
//               >
//                 <img 
//                   src="lovable-uploads\18bb5e78-f0b2-4cf7-b6c7-e17d62a79fdf.png" 
//                   alt="SVCE Logo" 
//                   className="w-12 h-12 object-contain rounded-full"
//                 />
//               </motion.div>
//               <div className="flex flex-col">
//                 <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
//                   SVCE Test Series
//                 </span>
//                 <span className="text-xs text-gray-600 font-medium">
//                   Swami Vivekanand College
//                 </span>
//               </div>
//             </div>
//             <div className="md:hidden flex items-center gap-2">
//               <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
//                 <img 
//                   src="/lovable-uploads\18bb5e78-f0b2-4cf7-b6c7-e17d62a79fdf.png" 
//                   alt="SVCE Logo" 
//                   className="w-full h-full object-contain rounded-full"
//                 />
//               </div>
//               <span className="text-base font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
//                 SVCE
//               </span>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-4">
//             {navLinks.map((link) => (
//               <Link 
//                 key={link.path}
//                 to={link.path}
//                 className={`relative px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
//                   isActive(link.path) 
//                     ? "bg-blue-50 text-blue-600" 
//                     : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
//                 }`}
//               >
//                 <span className="relative z-10 flex items-center gap-2">
//                   <link.icon className="w-4 h-4" />
//                   {link.label}
//                 </span>
//                 {isActive(link.path) && (
//                   <motion.div 
//                     layoutId="navActiveIndicator"
//                     className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 rounded-full"
//                     transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
//                   />
//                 )}
//               </Link>
//             ))}
//           </div>

//           {/* Desktop Auth Buttons */}
//           <div className="hidden md:flex items-center gap-3">
//             {user ? (
//               <div className="relative">
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   className="gap-2 px-3 py-2 rounded-full hover:bg-blue-50 border border-gray-200"
//                   onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
//                 >
//                   <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
//                     <User className="w-4 h-4" />
//                   </div>
//                   <span className="font-medium text-gray-800 text-sm">
//                     {user.email?.split('@')[0]}
//                   </span>
//                   <ChevronDown className={`w-4 h-4 transition-transform ${isUserDropdownOpen ? 'rotate-180' : ''}`} />
//                 </Button>

//                 <AnimatePresence>
//                   {isUserDropdownOpen && (
//                     <motion.div
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: 10 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute right-0 mt-2 w-56 rounded-lg bg-white shadow-lg border border-gray-200 overflow-hidden"
//                     >
//                       <div className="p-2">
//                         <div className="px-3 py-2 text-sm text-gray-600">
//                           Signed in as <span className="font-medium">{user.email}</span>
//                         </div>
//                         {(userRole === 'admin' || userRole === 'faculty') && (
//                           <div className="border-t border-gray-200 pt-2 mt-2">
//                             {userRole === 'admin' && (
//                               <Link
//                                 to="/admin"
//                                 onClick={() => setIsUserDropdownOpen(false)}
//                                 className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md ${
//                                   isActive('/admin')
//                                     ? "bg-blue-100 text-blue-600"
//                                     : "hover:bg-blue-50 text-gray-700"
//                                 }`}
//                               >
//                                 <Settings className="w-4 h-4" />
//                                 Admin Panel
//                               </Link>
//                             )}
//                             {(userRole === 'faculty' || userRole === 'admin') && (
//                               <Link
//                                 to="/faculty"
//                                 onClick={() => setIsUserDropdownOpen(false)}
//                                 className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md ${
//                                   isActive('/faculty')
//                                     ? "bg-blue-100 text-blue-600"
//                                     : "hover:bg-blue-50 text-gray-700"
//                                 }`}
//                               >
//                                 <Users className="w-4 h-4" />
//                                 Faculty Panel
//                               </Link>
//                             )}
//                           </div>
//                         )}
//                         <div className="border-t border-gray-200 pt-2 mt-2">
//                           <button
//                             onClick={handleSignOut}
//                             className="flex w-full items-center gap-2 px-3 py-2 text-sm rounded-md text-red-600 hover:bg-red-50"
//                           >
//                             <LogOut className="w-4 h-4" />
//                             Sign out
//                           </button>
//                         </div>
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             ) : (
//               <>
//                 <Button 
//                   variant="outline" 
//                   size="sm" 
//                   className="text-gray-700 hover:text-blue-600 hover:border-blue-600 border-gray-300 rounded-lg text-sm px-3"
//                   asChild
//                 >
//                   <Link to="/login">Login</Link>
//                 </Button>
//                 <Button 
//                   size="sm" 
//                   className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg text-sm px-3"
//                   asChild
//                 >
//                   <Link to="/signup">Get Started</Link>
//                 </Button>
//               </>
//             )}
//           </div>

//           {/* Mobile Auth Buttons - Only show Login/Signup when not logged in */}
//           <div className="md:hidden flex items-center gap-2">
//             {user ? (
//               // For logged-in users on mobile, show the hamburger menu
//               <>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => setIsMenuOpen(!isMenuOpen)}
//                   className="w-10 h-10 rounded-lg hover:bg-blue-50 border border-gray-200"
//                 >
//                   {isMenuOpen ? (
//                     <X className="w-5 h-5 text-gray-700" />
//                   ) : (
//                     <Menu className="w-5 h-5 text-gray-700" />
//                   )}
//                 </Button>
//               </>
//             ) : (
//               // For non-logged-in users on mobile, show Login and Signup buttons
//               <>
//                 <Button 
//                   variant="outline" 
//                   size="sm" 
//                   className="text-gray-700 hover:text-blue-600 hover:border-blue-600 border-gray-300 rounded-lg text-sm px-3"
//                   asChild
//                 >
//                   <Link to="/login">Login</Link>
//                 </Button>
//                 <Button 
//                   size="sm" 
//                   className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg text-sm px-3"
//                   asChild
//                 >
//                   <Link to="/signup">Sign Up</Link>
//                 </Button>
//               </>
//             )}
//           </div>
//         </div>

//         {/* Mobile Navigation - Only shown for logged-in users */}
//         <AnimatePresence>
//           {isMenuOpen && user && (
//             <>
//               {/* Overlay */}
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.2 }}
//                 className="md:hidden fixed inset-0 bg-black/40 z-40"
//                 onClick={() => setIsMenuOpen(false)}
//               />
              
//               {/* Menu */}
//               <motion.div
//                 initial={{ opacity: 0, x: 300 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: 300 }}
//                 transition={{ type: "spring", damping: 25, stiffness: 200 }}
//                 className="md:hidden fixed top-16 right-0 z-50 w-80 bg-white shadow-xl border-l border-gray-200 h-[calc(100vh-4rem)]"
//               >
//                 <div className="flex flex-col h-full px-4 pb-6 overflow-y-auto">
//                   {/* User Info */}
//                   <div className="px-4 py-5 flex items-center gap-3 border-b border-gray-200">
//                     <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
//                       <User className="w-6 h-6" />
//                     </div>
//                     <div className="flex-1">
//                       <div className="font-medium text-gray-900 text-sm">{user.email?.split('@')[0]}</div>
//                       <div className="text-xs text-gray-600">{user.email}</div>
//                     </div>
//                   </div>

//                   <div className="space-y-2 flex-1 py-4">
//                     {/* Main Navigation Links */}
//                     {navLinks.map((link) => (
//                       <Link
//                         key={link.path}
//                         to={link.path}
//                         onClick={() => setIsMenuOpen(false)}
//                         className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium ${
//                           isActive(link.path)
//                             ? "bg-blue-100 text-blue-600"
//                             : "text-gray-700 hover:bg-blue-50"
//                         }`}
//                       >
//                         <link.icon className="w-5 h-5" />
//                         {link.label}
//                       </Link>
//                     ))}
                    
//                     {/* Admin/Faculty Links */}
//                     {userRole === 'admin' || userRole === 'faculty' && (
//                       <>
//                         <div className="h-px bg-gray-200 my-3"></div>
//                         <div className="px-4 py-2">
//                           <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
//                             Management
//                           </div>
//                           <div className="space-y-2 pl-4">
//                             {userRole === 'admin' && (
//                               <Link
//                                 to="/admin"
//                                 onClick={() => setIsMenuOpen(false)}
//                                 className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
//                                   isActive('/admin')
//                                     ? "bg-blue-100 text-blue-600"
//                                     : "text-gray-700 hover:bg-blue-50"
//                                 }`}
//                               >
//                                 <Settings className="w-4 h-4" />
//                                 Admin Panel
//                               </Link>
//                             )}
//                             {(userRole === 'faculty' || userRole === 'admin') && (
//                               <Link
//                                 to="/faculty"
//                                 onClick={() => setIsMenuOpen(false)}
//                                 className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
//                                   isActive('/faculty')
//                                     ? "bg-blue-100 text-blue-600"
//                                     : "text-gray-700 hover:bg-blue-50"
//                                 }`}
//                               >
//                                 <Users className="w-4 h-4" />
//                                 Faculty Panel
//                               </Link>
//                             )}
//                           </div>
//                         </div>
//                       </>
//                     )}
                    
//                     {/* Sign Out Button */}
//                     <div className="h-px bg-gray-200 my-3"></div>
//                     <button
//                       onClick={handleSignOut}
//                       className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
//                     >
//                       <LogOut className="w-5 h-5" />
//                       Sign out
//                     </button>
//                   </div>
//                 </div>
//               </motion.div>
//             </>
//           )}
//         </AnimatePresence>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Menu, X, BookOpen, LogOut, Settings, Users,
  Home, TrendingUp, Info, ChevronDown, User
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (user) {
      fetchUserRole();
    } else {
      setUserRole(null);
    }
  }, [user]);

  const fetchUserRole = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('user_id', user.id)
      .single();

    if (error) {
      console.error('Error fetching user role:', error);
      return;
    }

    setUserRole(data.role);
  };

  const handleSignOut = async () => {
    await signOut();
    setIsMenuOpen(false);
    setIsUserDropdownOpen(false);
  };

  // Navigation links
  const baseNavLinks = [
    { path: "/", label: "Home", icon: Home },
    { path: "/test-series", label: "Test Series", icon: BookOpen },
    { path: "/about", label: "About", icon: Info }
  ];

  // Add "My Progress" link only for logged-in users
  const navLinks = user 
    ? [...baseNavLinks, { path: "/progress", label: "My Progress", icon: TrendingUp }]
    : baseNavLinks;

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="hidden md:flex items-center gap-2">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                // className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20"
              >
                <img 
                  src="lovable-uploads\18bb5e78-f0b2-4cf7-b6c7-e17d62a79fdf.png" 
                  alt="SVCE Logo" 
                  className="w-12 h-12 object-contain rounded-full"
                />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  SVCE Test Series
                </span>
                <span className="text-xs text-gray-600 font-medium">
                  Swami Vivekanand College
                </span>
              </div>
            </div>
            <div className="md:hidden flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
                <img 
                  src="/lovable-uploads\18bb5e78-f0b2-4cf7-b6c7-e17d62a79fdf.png" 
                  alt="SVCE Logo" 
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <span className="text-base font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                SVCE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path}
                className={`relative px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                  isActive(link.path) 
                    ? "bg-blue-50 text-blue-600" 
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </span>
                {isActive(link.path) && (
                  <motion.div 
                    layoutId="navActiveIndicator"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 px-3 py-2 rounded-full hover:bg-blue-50 border border-gray-200"
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                >
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-gray-800 text-sm">
                    {user.email?.split('@')[0]}
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isUserDropdownOpen ? 'rotate-180' : ''}`} />
                </Button>

                <AnimatePresence>
                  {isUserDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-56 rounded-lg bg-white shadow-lg border border-gray-200 overflow-hidden"
                    >
                      <div className="p-2">
                        <div className="px-3 py-2 text-sm text-gray-600">
                          Signed in as <span className="font-medium">{user.email}</span>
                        </div>
                        {(userRole === 'admin' || userRole === 'faculty') && (
                          <div className="border-t border-gray-200 pt-2 mt-2">
                            {userRole === 'admin' && (
                              <Link
                                to="/admin"
                                onClick={() => setIsUserDropdownOpen(false)}
                                className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md ${
                                  isActive('/admin')
                                    ? "bg-blue-100 text-blue-600"
                                    : "hover:bg-blue-50 text-gray-700"
                                }`}
                              >
                                <Settings className="w-4 h-4" />
                                Admin Panel
                              </Link>
                            )}
                            {(userRole === 'faculty' || userRole === 'admin') && (
                              <Link
                                to="/faculty"
                                onClick={() => setIsUserDropdownOpen(false)}
                                className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md ${
                                  isActive('/faculty')
                                    ? "bg-blue-100 text-blue-600"
                                    : "hover:bg-blue-50 text-gray-700"
                                }`}
                              >
                                <Users className="w-4 h-4" />
                                Faculty Panel
                              </Link>
                            )}
                          </div>
                        )}
                        <div className="border-t border-gray-200 pt-2 mt-2">
                          <button
                            onClick={handleSignOut}
                            className="flex w-full items-center gap-2 px-3 py-2 text-sm rounded-md text-red-600 hover:bg-red-50"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign out
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-gray-700 hover:text-blue-600 hover:border-blue-600 border-gray-300 rounded-lg text-sm px-3"
                  asChild
                >
                  <Link to="/login">Login</Link>
                </Button>
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg text-sm px-3"
                  asChild
                >
                  <Link to="/signup">Get Started</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {!user && (
              <>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-gray-700 hover:text-blue-600 hover:border-blue-600 border-gray-300 rounded-lg text-sm px-3"
                  asChild
                >
                  <Link to="/login">Login</Link>
                </Button>
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg text-sm px-3"
                  asChild
                >
                  <Link to="/signup">Sign Up</Link>
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="w-10 h-10 rounded-lg hover:bg-blue-50 border border-gray-200"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-gray-700" />
              ) : (
                <Menu className="w-5 h-5 text-gray-700" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden fixed inset-0 bg-black/40 z-40"
                onClick={() => setIsMenuOpen(false)}
              />
              
              {/* Menu */}
              <motion.div
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 300 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="md:hidden fixed top-16 right-0 z-50 w-80 bg-white shadow-xl border-l border-gray-200 h-[calc(100vh-4rem)]"
              >
                <div className="flex flex-col h-full px-4 pb-6 overflow-y-auto">
                  {/* User Info */}
                  {user && (
                    <div className="px-4 py-5 flex items-center gap-3 border-b border-gray-200">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                        <User className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 text-sm">{user.email?.split('@')[0]}</div>
                        <div className="text-xs text-gray-600">{user.email}</div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2 flex-1 py-4">
                    {/* Main Navigation Links */}
                    {navLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium ${
                          isActive(link.path)
                            ? "bg-blue-100 text-blue-600"
                            : "text-gray-700 hover:bg-blue-50"
                        }`}
                      >
                        <link.icon className="w-5 h-5" />
                        {link.label}
                      </Link>
                    ))}
                    
                    {/* Admin/Faculty Links */}
                    {user && (userRole === 'admin' || userRole === 'faculty') && (
                      <>
                        <div className="h-px bg-gray-200 my-3"></div>
                        <div className="px-4 py-2">
                          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                            Management
                          </div>
                          <div className="space-y-2 pl-4">
                            {userRole === 'admin' && (
                              <Link
                                to="/admin"
                                onClick={() => setIsMenuOpen(false)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                                  isActive('/admin')
                                    ? "bg-blue-100 text-blue-600"
                                    : "text-gray-700 hover:bg-blue-50"
                                }`}
                              >
                                <Settings className="w-4 h-4" />
                                Admin Panel
                              </Link>
                            )}
                            {(userRole === 'faculty' || userRole === 'admin') && (
                              <Link
                                to="/faculty"
                                onClick={() => setIsMenuOpen(false)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                                  isActive('/faculty')
                                    ? "bg-blue-100 text-blue-600"
                                    : "text-gray-700 hover:bg-blue-50"
                                }`}
                              >
                                <Users className="w-4 h-4" />
                                Faculty Panel
                              </Link>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                    
                    {/* Auth Buttons */}
                    {user ? (
                      <>
                        <div className="h-px bg-gray-200 my-3"></div>
                        <button
                          onClick={handleSignOut}
                          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
                        >
                          <LogOut className="w-5 h-5" />
                          Sign out
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="h-px bg-gray-200 my-3"></div>
                        <div className="space-y-3 pt-2 px-4">
                          <Button 
                            variant="outline" 
                            className="w-full gap-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 rounded-lg text-sm"
                            asChild
                          >
                            <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                              Login
                            </Link>
                          </Button>
                          <Button 
                            className="w-full gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg text-sm"
                            asChild
                          >
                            <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                              Create Account
                            </Link>
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;



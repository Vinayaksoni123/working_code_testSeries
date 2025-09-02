



import { Link, useParams } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";

interface Topic {
  id: string;
  name: string;
  description: string;
  questions?: number;
}

interface Category {
  id: string;
  name: string;
  description: string;
}

const Category = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (categoryId) {
      fetchCategoryAndTopics();
    }
  }, [categoryId]);

  const fetchCategoryAndTopics = async () => {
    try {
      // Fetch category details
      const { data: categoryData, error: categoryError } = await supabase
        .from('categories')
        .select('*')
        .eq('id', categoryId)
        .single();

      if (categoryError) throw categoryError;

      // Fetch topics for this category
      const { data: topicsData, error: topicsError } = await supabase
        .from('topics')
        .select(`
          id,
          name,
          description,
          questions:questions(count)
        `)
        .eq('category_id', categoryId);

      if (topicsError) throw topicsError;

      const topicsWithCounts = topicsData?.map(topic => ({
        ...topic,
        questions: topic.questions?.[0]?.count || 0
      })) || [];

      setCategory(categoryData);
      setTopics(topicsWithCounts);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 text-sm">Loading topics...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
            <Link to="/test-series" className="text-blue-600 hover:underline text-sm">
              Back to Test Series
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-800 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-striped-brick.png')] opacity-10"></div>
        <div className="absolute top-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-amber-400/20 to-yellow-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-lg text-white text-sm font-medium mb-4 border border-white/20">
              <BookOpen className="w-4 h-4 mr-2" />
              Swami Vivekanand College
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {category.name}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              {category.description}
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full text-gray-50">
            <path
              fill="currentColor"
              fillOpacity="1"
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Choose Your Topic
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Select a topic to start practicing with comprehensive test sets.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {topics.map((topic, index) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -4 }}
              >
                <Link to={`/topic/${categoryId}/${topic.id}`}>
                  <Card className="border-0 bg-white shadow-sm hover:shadow-md transition-all duration-300 rounded-xl h-full flex flex-col">
                    <div className="h-1 bg-gradient-to-r from-blue-600 to-cyan-600"></div>
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mb-4 shadow-md mx-auto">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg md:text-xl font-semibold text-gray-900 text-center mb-3 hover:text-blue-600 transition-colors">
                        {topic.name}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed text-center mb-4 flex-grow">
                        {topic.description}
                      </p>
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="text-center">
                          <div className="p-2 rounded-md bg-blue-50 mb-1 mx-auto w-8 h-8 flex items-center justify-center">
                            <BookOpen className="w-4 h-4 text-gray-700" />
                          </div>
                          <div className="font-semibold text-gray-900 text-xs">{topic.questions}</div>
                          <div className="text-xs text-gray-500">Questions</div>
                        </div>
                        <div className="text-center">
                          <div className="p-2 rounded-md bg-blue-50 mb-1 mx-auto w-8 h-8 flex items-center justify-center">
                            <Clock className="w-4 h-4 text-gray-700" />
                          </div>
                          <div className="font-semibold text-gray-900 text-xs">All Levels</div>
                          <div className="text-xs text-gray-500">Difficulty</div>
                        </div>
                      </div>
                      <motion.div 
                        className="mt-auto flex items-center justify-center bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium text-sm py-2 px-4 rounded-lg hover:shadow-md transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                      >
                        <span>Start Practice</span>
                        <motion.svg 
                          className="w-4 h-4 ml-2"
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                          animate={{ x: [0, 3, 0] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </motion.svg>
                      </motion.div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Back Navigation */}
      <section className="py-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/test-series" 
            className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors text-sm"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Test Series
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Category;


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
//                 // className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20"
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

//           {/* Mobile Menu Button */}
//           <div className="md:hidden flex items-center gap-2">
//             {!user && (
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
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="w-10 h-10 rounded-lg hover:bg-blue-50 border border-gray-200"
//             >
//               {isMenuOpen ? (
//                 <X className="w-5 h-5 text-gray-700" />
//               ) : (
//                 <Menu className="w-5 h-5 text-gray-700" />
//               )}
//             </Button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         <AnimatePresence>
//           {isMenuOpen && (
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
//                   {user && (
//                     <div className="px-4 py-5 flex items-center gap-3 border-b border-gray-200">
//                       <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
//                         <User className="w-6 h-6" />
//                       </div>
//                       <div className="flex-1">
//                         <div className="font-medium text-gray-900 text-sm">{user.email?.split('@')[0]}</div>
//                         <div className="text-xs text-gray-600">{user.email}</div>
//                       </div>
//                     </div>
//                   )}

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
//                     {user && (userRole === 'admin' || userRole === 'faculty') && (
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
                    
//                     {/* Auth Buttons */}
//                     {user ? (
//                       <>
//                         <div className="h-px bg-gray-200 my-3"></div>
//                         <button
//                           onClick={handleSignOut}
//                           className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
//                         >
//                           <LogOut className="w-5 h-5" />
//                           Sign out
//                         </button>
//                       </>
//                     ) : (
//                       <>
//                         <div className="h-px bg-gray-200 my-3"></div>
//                         <div className="space-y-3 pt-2 px-4">
//                           <Button 
//                             variant="outline" 
//                             className="w-full gap-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 rounded-lg text-sm"
//                             asChild
//                           >
//                             <Link to="/login" onClick={() => setIsMenuOpen(false)}>
//                               Login
//                             </Link>
//                           </Button>
//                           <Button 
//                             className="w-full gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg text-sm"
//                             asChild
//                           >
//                             <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
//                               Create Account
//                             </Link>
//                           </Button>
//                         </div>
//                       </>
//                     )}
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



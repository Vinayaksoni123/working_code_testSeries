// import { Link } from "react-router-dom";
// import { Card, CardContent } from "@/components/ui/card";
// import { Brain, Calculator, Languages, TrendingUp, Users, Clock, Sparkles } from "lucide-react";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import { useEffect, useState } from "react";
// import { supabase } from "@/integrations/supabase/client";
// import { motion } from "framer-motion";

// interface Category {
//   id: string;
//   name: string;
//   description: string;
//   topics?: number;
//   questions?: number;
// }

// const TestSeries = () => {
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [loading, setLoading] = useState(true);

//   const iconMap: { [key: string]: any } = {
//     "aptitude": Calculator,
//     "reasoning": Brain,
//     "verbal": Languages,
//     "coding": TrendingUp,
//     "default": Brain
//   };

//   const colorMap: { [key: string]: { gradient: string; shadow: string; glow: string } } = {
//     "aptitude": {
//       gradient: "from-blue-500 via-blue-600 to-indigo-600",
//       shadow: "shadow-blue-500/25",
//       glow: "hover:shadow-blue-500/40"
//     },
//     "reasoning": {
//       gradient: "from-purple-500 via-purple-600 to-pink-600",
//       shadow: "shadow-purple-500/25",
//       glow: "hover:shadow-purple-500/40"
//     },
//     "verbal": {
//       gradient: "from-green-500 via-emerald-600 to-teal-600",
//       shadow: "shadow-green-500/25",
//       glow: "hover:shadow-green-500/40"
//     },
//     "coding": {
//       gradient: "from-red-500 via-rose-600 to-orange-600",
//       shadow: "shadow-red-500/25",
//       glow: "hover:shadow-red-500/40"
//     },
//     "default": {
//       gradient: "from-gray-500 via-slate-600 to-zinc-600",
//       shadow: "shadow-gray-500/25",
//       glow: "hover:shadow-gray-500/40"
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   const fetchCategories = async () => {
//     try {
//       const { data, error } = await supabase
//         .from('categories')
//         .select(`
//           id,
//           name,
//           description,
//           topics:topics(count),
//           questions:topics(questions(count))
//         `);

//       if (error) throw error;

//       const categoriesWithCounts = data?.map(category => ({
//         ...category,
//         topics: category.topics?.[0]?.count || 0,
//         questions: category.questions?.reduce((total: number, topic: any) =>
//           total + (topic.questions?.[0]?.count || 0), 0) || 0
//       })) || [];

//       setCategories(categoriesWithCounts);
//     } catch (error) {
//       console.error('Error fetching categories:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getIconForCategory = (name: string) => {
//     const key = name.toLowerCase();
//     return iconMap[key] || iconMap.default;
//   };

//   const getColorForCategory = (name: string) => {
//     const key = name.toLowerCase();
//     return colorMap[key] || colorMap.default;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-background">
//         <Navbar />
//         <div className="flex items-center justify-center min-h-[60vh]">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary mx-auto"></div>
//             <p className="mt-4 text-muted-foreground">Loading categories...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />
      
//       {/* Header Section */}
//       <section className="py-20 bg-gradient-to-br from-primary via-purple-600 to-blue-600 relative overflow-hidden">
//         <div className="absolute inset-0 bg-black/10"></div>
//         <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-10 right-10 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-6">
//               <Sparkles className="w-4 h-4 mr-2" />
//               Premium Test Categories
//             </div>
//             <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
//               Test Series Categories
//             </h1>
//             <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
//               Choose your area of focus and start practicing with comprehensive test series
//               designed to help you excel in competitive exams.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Magic Bento Grid for Categories */}
//       <section className="py-20 relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid md:grid-cols-2 gap-8">
//             {categories.map((category, index) => {
//               const IconComponent = getIconForCategory(category.name);
//               const colorConfig = getColorForCategory(category.name);
              
//               return (
//                 <motion.div
//                   key={category.id}
//                   initial={{ opacity: 0, y: 50, scale: 0.95 }}
//                   animate={{ opacity: 1, y: 0, scale: 1 }}
//                   transition={{ delay: index * 0.15, duration: 0.6 }}
//                   whileHover={{ scale: 1.02, y: -5 }}
//                   className="group"
//                 >
//                   <Link to={`/category/${category.id}`}>
//                     <Card className={`
//                       relative overflow-hidden border-0 bg-white
//                       hover:shadow-2xl ${colorConfig.shadow} ${colorConfig.glow}
//                       transition-all duration-500 group-hover:scale-[1.02]
//                       before:absolute before:inset-0 before:bg-gradient-to-br before:from-transparent before:via-white/5 before:to-transparent before:opacity-0 before:group-hover:opacity-100 before:transition-opacity before:duration-500
//                     `}>
//                       <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
//                         <div className={`w-full h-full bg-gradient-to-br ${colorConfig.gradient} rounded-full blur-2xl`}></div>
//                       </div>
                      
//                       <CardContent className="relative p-8 h-full">
//                         {/* Magic sparkles effect */}
//                         <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                           <Sparkles className="w-5 h-5 text-gray-400 animate-pulse" />
//                         </div>
                        
//                         <div className="flex items-start space-x-6">
//                           <motion.div
//                             className={`
//                               relative w-20 h-20 bg-gradient-to-br ${colorConfig.gradient}
//                               rounded-2xl flex items-center justify-center shadow-lg ${colorConfig.shadow}
//                               group-hover:shadow-xl group-hover:scale-110
//                               transition-all duration-300
//                             `}
//                             whileHover={{ rotate: 5 }}
//                           >
//                             <IconComponent className="w-10 h-10 text-white" />
//                             <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl"></div>
//                           </motion.div>
                          
//                           <div className="flex-1 min-h-[120px] flex flex-col justify-between">
//                             <div>
//                               <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-600 group-hover:bg-clip-text transition-all duration-300">
//                                 {category.name}
//                               </h3>
//                               <p className="text-gray-600 mb-6 text-lg leading-relaxed">
//                                 {category.description}
//                               </p>
//                             </div>
                            
//                             {/* Stats Grid with improved spacing */}
//                             <div className="grid grid-cols-3 gap-6">
//                               <div className="text-center">
//                                 <div className="flex items-center justify-center mb-2">
//                                   <div className={`p-2 rounded-lg bg-gradient-to-br ${colorConfig.gradient} bg-opacity-10`}>
//                                     <Users className="w-4 h-4 text-gray-700" />
//                                   </div>
//                                 </div>
//                                 <div className="font-bold text-gray-900 text-lg">{category.topics}</div>
//                                 <div className="text-xs text-gray-500 font-medium">Topics</div>
//                               </div>
                              
//                               <div className="text-center">
//                                 <div className="flex items-center justify-center mb-2">
//                                   <div className={`p-2 rounded-lg bg-gradient-to-br ${colorConfig.gradient} bg-opacity-10`}>
//                                     <Brain className="w-4 h-4 text-gray-700" />
//                                   </div>
//                                 </div>
//                                 <div className="font-bold text-gray-900 text-lg">{category.questions}</div>
//                                 <div className="text-xs text-gray-500 font-medium">Questions</div>
//                               </div>
                              
//                               <div className="text-center">
//                                 <div className="flex items-center justify-center mb-2">
//                                   <div className={`p-2 rounded-lg bg-gradient-to-br ${colorConfig.gradient} bg-opacity-10`}>
//                                     <Clock className="w-4 h-4 text-gray-700" />
//                                   </div>
//                                 </div>
//                                 <div className="font-bold text-gray-900 text-sm">All Levels</div>
//                                 <div className="text-xs text-gray-500 font-medium">Difficulty</div>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
                        
//                         {/* Call to action with gradient */}
//                         <div className="mt-8 flex items-center justify-between">
//                           <div className={`
//                             flex items-center text-transparent bg-gradient-to-r ${colorConfig.gradient} bg-clip-text
//                             font-semibold group-hover:translate-x-2 transition-transform duration-300
//                           `}>
//                             Start Practicing
//                             <svg className="w-5 h-5 ml-2 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
//                             </svg>
//                           </div>
                          
//                           {/* Progress indicator */}
//                           <div className="w-2 h-2 rounded-full bg-gray-300 group-hover:bg-primary transition-colors duration-300"></div>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </Link>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Enhanced How it Works Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-16"
//           >
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
//             <p className="text-xl text-gray-600">Simple steps to ace your preparation</p>
//           </motion.div>
          
//           <div className="grid md:grid-cols-3 gap-12">
//             {[
//               {
//                 step: 1,
//                 title: "Choose Category",
//                 description: "Select your test category based on your preparation needs",
//                 color: "from-blue-500 to-blue-600"
//               },
//               {
//                 step: 2,
//                 title: "Pick Topics",
//                 description: "Choose specific topics you want to practice and improve",
//                 color: "from-purple-500 to-purple-600"
//               },
//               {
//                 step: 3,
//                 title: "Take Tests",
//                 description: "Practice with timed tests and track your progress",
//                 color: "from-green-500 to-green-600"
//               }
//             ].map((item, index) => (
//               <motion.div
//                 key={item.step}
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.2, duration: 0.6 }}
//                 className="text-center group"
//               >
//                 <div className={`
//                   w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl
//                   flex items-center justify-center text-white font-bold text-xl
//                   mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300
//                 `}>
//                   {item.step}
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
//                 <p className="text-gray-600 leading-relaxed">{item.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default TestSeries;

// import { Link } from "react-router-dom";
// import { Card, CardContent } from "@/components/ui/card";
// import { Brain, Calculator, Languages, TrendingUp, Users, Clock, Sparkles, BookOpen, GraduationCap, Award } from "lucide-react";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import { useEffect, useState } from "react";
// import { supabase } from "@/integrations/supabase/client";
// import { motion } from "framer-motion";

// interface Category {
//   id: string;
//   name: string;
//   description: string;
//   topics?: number;
//   questions?: number;
// }

// const TestSeries = () => {
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [loading, setLoading] = useState(true);

//   const iconMap: { [key: string]: any } = {
//     "mathematics": Calculator,
//     "physics": Brain,
//     "chemistry": Languages,
//     "computer science": TrendingUp,
//     "english": BookOpen,
//     "biology": GraduationCap,
//     "default": BookOpen
//   };

//   const colorMap: { [key: string]: {
//     gradient: string;
//     light: string;
//     dark: string;
//     shadow: string;
//     glow: string;
//     text: string;
//   } } = {
//     "mathematics": {
//       gradient: "from-blue-500 to-indigo-600",
//       light: "bg-blue-50",
//       dark: "bg-blue-100",
//       shadow: "shadow-blue-500/30",
//       glow: "hover:shadow-blue-500/50",
//       text: "text-blue-700"
//     },
//     "physics": {
//       gradient: "from-purple-500 to-pink-600",
//       light: "bg-purple-50",
//       dark: "bg-purple-100",
//       shadow: "shadow-purple-500/30",
//       glow: "hover:shadow-purple-500/50",
//       text: "text-purple-700"
//     },
//     "chemistry": {
//       gradient: "from-green-500 to-teal-600",
//       light: "bg-green-50",
//       dark: "bg-green-100",
//       shadow: "shadow-green-500/30",
//       glow: "hover:shadow-green-500/50",
//       text: "text-green-700"
//     },
//     "computer science": {
//       gradient: "from-red-500 to-orange-600",
//       light: "bg-red-50",
//       dark: "bg-red-100",
//       shadow: "shadow-red-500/30",
//       glow: "hover:shadow-red-500/50",
//       text: "text-red-700"
//     },
//     "english": {
//       gradient: "from-amber-500 to-orange-600",
//       light: "bg-amber-50",
//       dark: "bg-amber-100",
//       shadow: "shadow-amber-500/30",
//       glow: "hover:shadow-amber-500/50",
//       text: "text-amber-700"
//     },
//     "biology": {
//       gradient: "from-emerald-500 to-lime-600",
//       light: "bg-emerald-50",
//       dark: "bg-emerald-100",
//       shadow: "shadow-emerald-500/30",
//       glow: "hover:shadow-emerald-500/50",
//       text: "text-emerald-700"
//     },
//     "default": {
//       gradient: "from-gray-500 to-zinc-600",
//       light: "bg-gray-50",
//       dark: "bg-gray-100",
//       shadow: "shadow-gray-500/30",
//       glow: "hover:shadow-gray-500/50",
//       text: "text-gray-700"
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   const fetchCategories = async () => {
//     try {
//       const { data, error } = await supabase
//         .from('categories')
//         .select(`
//           id,
//           name,
//           description,
//           topics:topics(count),
//           questions:topics(questions(count))
//         `);

//       if (error) throw error;

//       const categoriesWithCounts = data?.map(category => ({
//         ...category,
//         topics: category.topics?.[0]?.count || 0,
//         questions: category.questions?.reduce((total: number, topic: any) =>
//           total + (topic.questions?.[0]?.count || 0), 0) || 0
//       })) || [];

//       setCategories(categoriesWithCounts);
//     } catch (error) {
//       console.error('Error fetching categories:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getIconForCategory = (name: string) => {
//     const key = name.toLowerCase();
//     return iconMap[key] || iconMap.default;
//   };

//   const getColorForCategory = (name: string) => {
//     const key = name.toLowerCase();
//     return colorMap[key] || colorMap.default;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-background">
//         <Navbar />
//         <div className="flex items-center justify-center min-h-[60vh]">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//             <p className="mt-4 text-gray-600">Loading subjects...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
//       <Navbar />
      
//       {/* Header Section */}
//       <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-800 relative overflow-hidden">
//         <div className="absolute inset-0 bg-black/10"></div>
//         <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-10 right-10 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-6">
//               <Award className="w-4 h-4 mr-2" />
//               Swami Vivekanand College of Institutions
//             </div>
//             <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
//               Academic Test Series
//             </h1>
//             <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
//               Comprehensive subject-wise test series designed by expert faculty to help you
//               excel in your academic examinations and build strong conceptual foundations.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Subjects Grid */}
//       <section className="py-20 relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <motion.h2
//               className="text-4xl font-bold text-gray-900 mb-4"
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//             >
//               Subject-wise Test Series
//             </motion.h2>
//             <motion.p
//               className="text-xl text-gray-600 max-w-3xl mx-auto"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//             >
//               Choose your academic subjects and practice with comprehensive test series
//               designed by our expert faculty members.
//             </motion.p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {categories.map((category, index) => {
//               const IconComponent = getIconForCategory(category.name);
//               const colorConfig = getColorForCategory(category.name);
              
//               return (
//                 <motion.div
//                   key={category.id}
//                   initial={{ opacity: 0, y: 50, scale: 0.9, rotate: -2 }}
//                   animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
//                   transition={{
//                     delay: index * 0.1,
//                     duration: 0.6,
//                     type: "spring",
//                     stiffness: 100,
//                     damping: 15
//                   }}
//                   whileHover={{
//                     scale: 1.03,
//                     y: -8,
//                     transition: { duration: 0.3 }
//                   }}
//                   className="group"
//                 >
//                   <Link to={`/category/${category.id}`}>
//                     <Card className={`
//                       relative overflow-hidden border-0 bg-white
//                       hover:shadow-2xl ${colorConfig.shadow} ${colorConfig.glow}
//                       transition-all duration-500 group-hover:scale-[1.03]
//                       h-full flex flex-col
//                       before:absolute before:inset-0 before:bg-gradient-to-br before:from-transparent before:via-white/10 before:to-white/5 before:opacity-0 before:group-hover:opacity-100 before:transition-opacity before:duration-500
//                     `}>
//                       {/* Animated gradient border */}
//                       <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:via-white/5 group-hover:to-white/10 transition-all duration-700 rounded-xl"></div>
                      
//                       {/* Floating particles effect */}
//                       <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
//                         {[...Array(5)].map((_, i) => (
//                           <motion.div
//                             key={i}
//                             className="absolute w-2 h-2 rounded-full bg-white"
//                             initial={{
//                               scale: 0,
//                               opacity: 0,
//                               x: Math.random() * 100 - 50,
//                               y: Math.random() * 100 - 50
//                             }}
//                             whileHover={{
//                               scale: [0, 1.2, 0],
//                               opacity: [0, 0.8, 0],
//                               transition: {
//                                 duration: 1.5,
//                                 delay: i * 0.3,
//                                 repeat: Infinity
//                               }
//                             }}
//                           />
//                         ))}
//                       </div>

//                       <CardContent className="relative p-6 flex flex-col h-full">
//                         {/* Icon with enhanced animation */}
//                         <motion.div
//                           className={`
//                             relative w-16 h-16 bg-gradient-to-br ${colorConfig.gradient}
//                             rounded-2xl flex items-center justify-center shadow-lg ${colorConfig.shadow} mb-6
//                             group-hover:shadow-xl
//                             transition-all duration-500
//                             mx-auto
//                           `}
//                           whileHover={{
//                             rotate: [0, -5, 5, 0],
//                             scale: 1.1,
//                             transition: { duration: 0.5 }
//                           }}
//                         >
//                           <IconComponent className="w-8 h-8 text-white" />
//                           <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          
//                           {/* Glow effect */}
//                           <motion.div
//                             className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20"
//                             animate={{
//                               scale: [1, 1.2, 1],
//                               opacity: [0, 0.2, 0],
//                             }}
//                             transition={{
//                               duration: 2,
//                               repeat: Infinity,
//                               delay: index * 0.2
//                             }}
//                           />
//                         </motion.div>
                        
//                         {/* Content */}
//                         <div className="flex-1 flex flex-col justify-between">
//                           <div>
//                             <h3 className={`text-xl font-bold mb-3 text-center text-gray-900 group-hover:${colorConfig.text} transition-colors duration-300`}>
//                               {category.name}
//                             </h3>
//                             <p className="text-gray-600 mb-6 text-sm leading-relaxed text-center">
//                               {category.description}
//                             </p>
//                           </div>
                          
//                           {/* Stats with improved animation */}
//                           <div className="grid grid-cols-3 gap-4 mb-6">
//                             <motion.div
//                               className="text-center"
//                               whileHover={{ scale: 1.05 }}
//                               transition={{ duration: 0.2 }}
//                             >
//                               <div className={`p-2 rounded-lg ${colorConfig.light} mb-2 mx-auto w-10 h-10 flex items-center justify-center`}>
//                                 <BookOpen className="w-4 h-4 text-gray-700" />
//                               </div>
//                               <div className="font-bold text-gray-900 text-sm">{category.topics}</div>
//                               <div className="text-xs text-gray-500 font-medium">Chapters</div>
//                             </motion.div>
                            
//                             <motion.div
//                               className="text-center"
//                               whileHover={{ scale: 1.05 }}
//                               transition={{ duration: 0.2, delay: 0.1 }}
//                             >
//                               <div className={`p-2 rounded-lg ${colorConfig.light} mb-2 mx-auto w-10 h-10 flex items-center justify-center`}>
//                                 <Brain className="w-4 h-4 text-gray-700" />
//                               </div>
//                               <div className="font-bold text-gray-900 text-sm">{category.questions}</div>
//                               <div className="text-xs text-gray-500 font-medium">Questions</div>
//                             </motion.div>
                            
//                             <motion.div
//                               className="text-center"
//                               whileHover={{ scale: 1.05 }}
//                               transition={{ duration: 0.2, delay: 0.2 }}
//                             >
//                               <div className={`p-2 rounded-lg ${colorConfig.light} mb-2 mx-auto w-10 h-10 flex items-center justify-center`}>
//                                 <Clock className="w-4 h-4 text-gray-700" />
//                               </div>
//                               <div className="font-bold text-gray-900 text-xs">All Levels</div>
//                               <div className="text-xs text-gray-500 font-medium">Difficulty</div>
//                             </motion.div>
//                           </div>
//                         </div>
                        
//                         {/* Animated CTA button */}
//                         <motion.div
//                           className={`
//                             flex items-center justify-center text-transparent bg-gradient-to-r ${colorConfig.gradient} bg-clip-text
//                             font-semibold transition-all duration-300 group-hover:scale-105
//                             border border-transparent group-hover:border-current rounded-lg py-2 px-4
//                             group-hover:bg-white/10 backdrop-blur-sm
//                           `}
//                           whileHover={{
//                             boxShadow: `0 0 20px ${colorConfig.text.replace('text-', '').replace('-700', '')}40`
//                           }}
//                         >
//                           Start Learning
//                           <motion.svg
//                             className="w-4 h-4 ml-2"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                             animate={{ x: [0, 5, 0] }}
//                             transition={{ duration: 1, repeat: Infinity }}
//                           >
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
//                           </motion.svg>
//                         </motion.div>
//                       </CardContent>
//                     </Card>
//                   </Link>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* How it Works Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-16"
//           >
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
//             <p className="text-xl text-gray-600">Simple steps to academic excellence</p>
//           </motion.div>
          
//           <div className="grid md:grid-cols-3 gap-12">
//             {[
//               {
//                 step: 1,
//                 title: "Select Subject",
//                 description: "Choose your academic subject based on your curriculum",
//                 color: "from-blue-500 to-blue-600"
//               },
//               {
//                 step: 2,
//                 title: "Study Chapters",
//                 description: "Learn concepts through comprehensive study materials",
//                 color: "from-purple-500 to-purple-600"
//               },
//               {
//                 step: 3,
//                 title: "Take Tests",
//                 description: "Practice with chapter-wise and subject-wise tests",
//                 color: "from-green-500 to-green-600"
//               }
//             ].map((item, index) => (
//               <motion.div
//                 key={item.step}
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.2, duration: 0.6 }}
//                 className="text-center group"
//               >
//                 <div className={`
//                   w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl
//                   flex items-center justify-center text-white font-bold text-xl
//                   mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300
//                 `}>
//                   {item.step}
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
//                 <p className="text-gray-600 leading-relaxed">{item.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default TestSeries;

// import { Link } from "react-router-dom";
// import { Card, CardContent } from "@/components/ui/card";
// import { Brain, Calculator, Languages, TrendingUp, Clock, Sparkles, BookOpen, GraduationCap, Award } from "lucide-react";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import { useEffect, useState } from "react";
// import { supabase } from "@/integrations/supabase/client";
// import { motion } from "framer-motion";

// interface Category {
//   id: string;
//   name: string;
//   description: string;
//   topics?: number;
//   questions?: number;
// }

// const TestSeries = () => {
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [loading, setLoading] = useState(true);

//   const iconMap: { [key: string]: any } = {
//     "mathematics": Calculator,
//     "physics": Brain,
//     "chemistry": Languages,
//     "computer science": TrendingUp,
//     "english": BookOpen,
//     "biology": GraduationCap,
//     "default": BookOpen
//   };

//   const colorMap: { [key: string]: {
//     gradient: string;
//     light: string;
//     dark: string;
//     shadow: string;
//     glow: string;
//     text: string;
//   } } = {
//     "mathematics": {
//       gradient: "from-blue-500 to-indigo-600",
//       light: "bg-blue-50",
//       dark: "bg-blue-100",
//       shadow: "shadow-blue-500/30",
//       glow: "hover:shadow-blue-500/50",
//       text: "text-blue-700"
//     },
//     "physics": {
//       gradient: "from-purple-500 to-pink-600",
//       light: "bg-purple-50",
//       dark: "bg-purple-100",
//       shadow: "shadow-purple-500/30",
//       glow: "hover:shadow-purple-500/50",
//       text: "text-purple-700"
//     },
//     "chemistry": {
//       gradient: "from-green-500 to-teal-600",
//       light: "bg-green-50",
//       dark: "bg-green-100",
//       shadow: "shadow-green-500/30",
//       glow: "hover:shadow-green-500/50",
//       text: "text-green-700"
//     },
//     "computer science": {
//       gradient: "from-red-500 to-orange-600",
//       light: "bg-red-50",
//       dark: "bg-red-100",
//       shadow: "shadow-red-500/30",
//       glow: "hover:shadow-red-500/50",
//       text: "text-red-700"
//     },
//     "english": {
//       gradient: "from-amber-500 to-orange-600",
//       light: "bg-amber-50",
//       dark: "bg-amber-100",
//       shadow: "shadow-amber-500/30",
//       glow: "hover:shadow-amber-500/50",
//       text: "text-amber-700"
//     },
//     "biology": {
//       gradient: "from-emerald-500 to-lime-600",
//       light: "bg-emerald-50",
//       dark: "bg-emerald-100",
//       shadow: "shadow-emerald-500/30",
//       glow: "hover:shadow-emerald-500/50",
//       text: "text-emerald-700"
//     },
//     "default": {
//       gradient: "from-gray-500 to-zinc-600",
//       light: "bg-gray-50",
//       dark: "bg-gray-100",
//       shadow: "shadow-gray-500/30",
//       glow: "hover:shadow-gray-500/50",
//       text: "text-gray-700"
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   const fetchCategories = async () => {
//     try {
//       const { data, error } = await supabase
//         .from('categories')
//         .select(`
//           id,
//           name,
//           description,
//           topics:topics(count),
//           questions:topics(questions(count))
//         `);

//       if (error) throw error;

//       const categoriesWithCounts = data?.map(category => ({
//         ...category,
//         topics: category.topics?.[0]?.count || 0,
//         questions: category.questions?.reduce((total: number, topic: any) =>
//           total + (topic.questions?.[0]?.count || 0), 0) || 0
//       })) || [];

//       setCategories(categoriesWithCounts);
//     } catch (error) {
//       console.error('Error fetching categories:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getIconForCategory = (name: string) => {
//     const key = name.toLowerCase();
//     return iconMap[key] || iconMap.default;
//   };

//   const getColorForCategory = (name: string) => {
//     const key = name.toLowerCase();
//     return colorMap[key] || colorMap.default;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-background">
//         <Navbar />
//         <div className="flex items-center justify-center min-h-[60vh]">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//             <p className="mt-4 text-gray-600">Loading subjects...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
//       <Navbar />
      
//       {/* Header Section */}
//       <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-800 relative overflow-hidden">
//         <div className="absolute inset-0 bg-black/10"></div>
//         <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-10 right-10 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-6">
//               <Award className="w-4 h-4 mr-2" />
//               Swami Vivekanand College of Institutions
//             </div>
//             <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
//               Academic Test Series
//             </h1>
//             <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
//               Comprehensive subject-wise test series designed by expert faculty to help you
//               excel in your academic examinations and build strong conceptual foundations.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Subjects Grid */}
//       <section className="py-20 relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <motion.h2
//               className="text-4xl font-bold text-gray-900 mb-4"
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//             >
//               Subject-wise Test Series
//             </motion.h2>
//             <motion.p
//               className="text-xl text-gray-600 max-w-3xl mx-auto"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//             >
//               Choose your academic subjects and practice with comprehensive test series
//               designed by our expert faculty members.
//             </motion.p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {categories.map((category, index) => {
//               const IconComponent = getIconForCategory(category.name);
//               const colorConfig = getColorForCategory(category.name);
              
//               return (
//                 <motion.div
//                   key={category.id}
//                   initial={{ opacity: 0, y: 50, scale: 0.9 }}
//                   animate={{ opacity: 1, y: 0, scale: 1 }}
//                   transition={{
//                     delay: index * 0.1,
//                     duration: 0.6,
//                     type: "spring",
//                     stiffness: 100,
//                     damping: 15
//                   }}
//                   whileHover={{
//                     scale: 1.03,
//                     y: -8,
//                     transition: { duration: 0.3 }
//                   }}
//                   className="group"
//                 >
//                   <Link to={`/category/${category.id}`}>
//                     <Card className={`
//                       relative overflow-hidden border-0 bg-white
//                       hover:shadow-2xl ${colorConfig.shadow} ${colorConfig.glow}
//                       transition-all duration-500 group-hover:scale-[1.03]
//                       h-full flex flex-col border-2 border-transparent group-hover:border-blue-200
//                       rounded-2xl
//                     `}>
//                       {/* Gradient accent line at top */}
//                       <div className={`h-2 bg-gradient-to-r ${colorConfig.gradient}`}></div>
                      
//                       <CardContent className="relative p-6 flex flex-col h-full">
//                         {/* Icon with enhanced animation */}
//                         <motion.div
//                           className={`
//                             relative w-16 h-16 bg-gradient-to-br ${colorConfig.gradient}
//                             rounded-2xl flex items-center justify-center shadow-lg ${colorConfig.shadow} mb-6
//                             group-hover:shadow-xl
//                             transition-all duration-500
//                             mx-auto
//                           `}
//                           whileHover={{
//                             rotate: [0, -5, 5, 0],
//                             scale: 1.1,
//                             transition: { duration: 0.5 }
//                           }}
//                         >
//                           <IconComponent className="w-8 h-8 text-white" />
                          
//                           {/* Glow effect */}
//                           <motion.div
//                             className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20"
//                             animate={{
//                               scale: [1, 1.2, 1],
//                               opacity: [0, 0.2, 0],
//                             }}
//                             transition={{
//                               duration: 2,
//                               repeat: Infinity,
//                               delay: index * 0.2
//                             }}
//                           />
//                         </motion.div>
                        
//                         {/* Content */}
//                         <div className="flex-1 flex flex-col justify-between">
//                           <div>
//                             <h3 className={`text-xl font-bold mb-3 text-center text-gray-900 group-hover:${colorConfig.text} transition-colors duration-300`}>
//                               {category.name}
//                             </h3>
//                             <p className="text-gray-600 mb-6 text-sm leading-relaxed text-center">
//                               {category.description}
//                             </p>
//                           </div>
                          
//                           {/* Stats with improved layout */}
//                           <div className="grid grid-cols-3 gap-4 mb-6">
//                             <motion.div
//                               className="text-center"
//                               whileHover={{ scale: 1.05 }}
//                               transition={{ duration: 0.2 }}
//                             >
//                               <div className={`p-2 rounded-lg ${colorConfig.light} mb-2 mx-auto w-10 h-10 flex items-center justify-center`}>
//                                 <BookOpen className="w-4 h-4 text-gray-700" />
//                               </div>
//                               <div className="font-bold text-gray-900 text-sm">{category.topics}</div>
//                               <div className="text-xs text-gray-500 font-medium">Chapters</div>
//                             </motion.div>
                            
//                             <motion.div
//                               className="text-center"
//                               whileHover={{ scale: 1.05 }}
//                               transition={{ duration: 0.2, delay: 0.1 }}
//                             >
//                               <div className={`p-2 rounded-lg ${colorConfig.light} mb-2 mx-auto w-10 h-10 flex items-center justify-center`}>
//                                 <Brain className="w-4 h-4 text-gray-700" />
//                               </div>
//                               <div className="font-bold text-gray-900 text-sm">{category.questions}</div>
//                               <div className="text-xs text-gray-500 font-medium">Questions</div>
//                             </motion.div>
                            
//                             <motion.div
//                               className="text-center"
//                               whileHover={{ scale: 1.05 }}
//                               transition={{ duration: 0.2, delay: 0.2 }}
//                             >
//                               <div className={`p-2 rounded-lg ${colorConfig.light} mb-2 mx-auto w-10 h-10 flex items-center justify-center`}>
//                                 <Clock className="w-4 h-4 text-gray-700" />
//                               </div>
//                               <div className="font-bold text-gray-900 text-xs">All Levels</div>
//                               <div className="text-xs text-gray-500 font-medium">Difficulty</div>
//                             </motion.div>
//                           </div>
//                         </div>
                        
//                         {/* Animated CTA button */}
//                         <motion.div
//                           className={`
//                             flex items-center justify-center ${colorConfig.text}
//                             font-semibold transition-all duration-300 group-hover:scale-105
//                             border border-transparent group-hover:border-current rounded-lg py-3 px-4
//                             group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-50
//                             group-hover:shadow-md
//                           `}
//                           whileHover={{
//                             boxShadow: `0 4px 14px ${colorConfig.text.replace('text-', '').replace('-700', '')}40`
//                           }}
//                         >
//                           <span>Start Learning</span>
//                           <motion.svg
//                             className="w-4 h-4 ml-2"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                             animate={{ x: [0, 4, 0] }}
//                             transition={{ duration: 1, repeat: Infinity }}
//                           >
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
//                           </motion.svg>
//                         </motion.div>
//                       </CardContent>
//                     </Card>
//                   </Link>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* How it Works Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-16"
//           >
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
//             <p className="text-xl text-gray-600">Simple steps to academic excellence</p>
//           </motion.div>
          
//           <div className="grid md:grid-cols-3 gap-12">
//             {[
//               {
//                 step: 1,
//                 title: "Select Subject",
//                 description: "Choose your academic subject based on your curriculum",
//                 color: "from-blue-500 to-blue-600"
//               },
//               {
//                 step: 2,
//                 title: "Study Chapters",
//                 description: "Learn concepts through comprehensive study materials",
//                 color: "from-purple-500 to-purple-600"
//               },
//               {
//                 step: 3,
//                 title: "Take Tests",
//                 description: "Practice with chapter-wise and subject-wise tests",
//                 color: "from-green-500 to-green-600"
//               }
//             ].map((item, index) => (
//               <motion.div
//                 key={item.step}
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.2, duration: 0.6 }}
//                 className="text-center group"
//               >
//                 <div className={`
//                   w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl
//                   flex items-center justify-center text-white font-bold text-xl
//                   mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300
//                 `}>
//                   {item.step}
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
//                 <p className="text-gray-600 leading-relaxed">{item.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default TestSeries;


import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Calculator, Languages, TrendingUp, Clock, BookOpen, GraduationCap, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";

interface Category {
  id: string;
  name: string;
  description: string;
  topics?: number;
  questions?: number;
}

const TestSeries = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const iconMap: { [key: string]: any } = {
    mathematics: Calculator,
    physics: Brain,
    chemistry: Languages,
    "computer science": TrendingUp,
    english: BookOpen,
    biology: GraduationCap,
    default: BookOpen,
  };

  const colorMap: { [key: string]: { 
    gradient: string; 
    light: string;
    dark: string;
    shadow: string;
    glow: string;
    text: string;
  } } = {
    mathematics: { 
      gradient: "from-blue-600 to-cyan-600", 
      light: "bg-blue-50",
      dark: "bg-blue-100",
      shadow: "shadow-blue-600/20", 
      glow: "hover:shadow-blue-600/40",
      text: "text-blue-700",
    },
    physics: { 
      gradient: "from-purple-600 to-pink-600", 
      light: "bg-purple-50",
      dark: "bg-purple-100",
      shadow: "shadow-purple-600/20", 
      glow: "hover:shadow-purple-600/40",
      text: "text-purple-700",
    }, 
    chemistry: { 
      gradient: "from-green-600 to-teal-600", 
      light: "bg-green-50",
      dark: "bg-green-100",
      shadow: "shadow-green-600/20", 
      glow: "hover:shadow-green-600/40",
      text: "text-green-700",
    },
    "computer science": { 
      gradient: "from-red-600 to-orange-600", 
      light: "bg-red-50",
      dark: "bg-red-100",
      shadow: "shadow-red-600/20", 
      glow: "hover:shadow-red-600/40",
      text: "text-red-700",
    },
    english: { 
      gradient: "from-amber-500 to-yellow-500", 
      light: "bg-amber-50",
      dark: "bg-amber-100",
      shadow: "shadow-amber-500/20", 
      glow: "hover:shadow-amber-500/40",
      text: "text-amber-700",
    },
    biology: { 
      gradient: "from-emerald-600 to-lime-600", 
      light: "bg-emerald-50",
      dark: "bg-emerald-100",
      shadow: "shadow-emerald-600/20", 
      glow: "hover:shadow-emerald-600/40",
      text: "text-emerald-700",
    },
    default: { 
      gradient: "from-gray-500 to-zinc-600", 
      light: "bg-gray-50",
      dark: "bg-gray-100",
      shadow: "shadow-gray-500/20", 
      glow: "hover:shadow-gray-500/40",
      text: "text-gray-700",
    },
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select(`
          id,
          name,
          description,
          topics:topics(count),
          questions:topics(questions(count))
        `);

      if (error) throw error;

      const categoriesWithCounts = data?.map(category => ({
        ...category,
        topics: category.topics?.[0]?.count || 0,
        questions: category.questions?.reduce((total: number, topic: any) => 
          total + (topic.questions?.[0]?.count || 0), 0) || 0,
      })) || [];

      setCategories(categoriesWithCounts);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIconForCategory = (name: string) => {
    const key = name.toLowerCase();
    return iconMap[key] || iconMap.default;
  };

  const getColorForCategory = (name: string) => {
    const key = name.toLowerCase();
    return colorMap[key] || colorMap.default;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 text-sm">Loading subjects...</p>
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
              <Award className="w-4 h-4 mr-2" />
              Swami Vivekanand College
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
              Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">Test Series</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Master your subjects with expertly crafted test series, designed to build strong foundations and boost your exam performance.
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

      {/* Subjects Grid */}
      <section className="py-16 md:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <motion.h2 
              className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Subject-wise <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Test Series</span>
            </motion.h2>
            <motion.p 
              className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Practice with our comprehensive test series, tailored for each subject by expert faculty.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {categories.map((category, index) => {
              const IconComponent = getIconForCategory(category.name);
              const colorConfig = getColorForCategory(category.name);
              
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    delay: index * 0.1, 
                    duration: 0.5,
                    type: "spring",
                    stiffness: 120,
                    damping: 15,
                  }}
                  whileHover={{ 
                    scale: 1.02, 
                    y: -4,
                    transition: { duration: 0.3 },
                  }}
                  className="group"
                >
                  <Link to={`/category/${category.id}`}>
                    <Card className={`
                      relative overflow-hidden border-0 bg-white
                      ${colorConfig.shadow} ${colorConfig.glow}
                      rounded-xl h-full flex flex-col
                      transition-all duration-300
                    `}>
                      <div className={`h-1 bg-gradient-to-r ${colorConfig.gradient}`}></div>
                      <CardContent className="p-5 md:p-6 flex flex-col h-full">
                        <motion.div 
                          className={`
                            w-12 h-12 bg-gradient-to-br ${colorConfig.gradient}
                            rounded-lg flex items-center justify-center
                            mb-4 mx-auto
                            shadow-md ${colorConfig.shadow}
                            group-hover:shadow-lg
                          `}
                          whileHover={{ 
                            scale: 1.1,
                            transition: { duration: 0.3 },
                          }}
                        >
                          <IconComponent className="w-6 h-6 text-white" />
                        </motion.div>
                        <h3 className={`text-lg md:text-xl font-semibold text-gray-900 text-center mb-3 group-hover:${colorConfig.text} transition-colors duration-300`}>
                          {category.name}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed text-center mb-4 flex-grow">
                          {category.description}
                        </p>
                        <div className="grid grid-cols-3 gap-3 mb-4">
                          <motion.div 
                            className="text-center"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className={`p-2 rounded-md ${colorConfig.light} mb-1 mx-auto w-8 h-8 flex items-center justify-center`}>
                              <BookOpen className="w-4 h-4 text-gray-700" />
                            </div>
                            <div className="font-semibold text-gray-900 text-xs">{category.topics}</div>
                            <div className="text-xs text-gray-500">Chapters</div>
                          </motion.div>
                          <motion.div 
                            className="text-center"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className={`p-2 rounded-md ${colorConfig.light} mb-1 mx-auto w-8 h-8 flex items-center justify-center`}>
                              <Brain className="w-4 h-4 text-gray-700" />
                            </div>
                            <div className="font-semibold text-gray-900 text-xs">{category.questions}</div>
                            <div className="text-xs text-gray-500">Questions</div>
                          </motion.div>
                          <motion.div 
                            className="text-center"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className={`p-2 rounded-md ${colorConfig.light} mb-1 mx-auto w-8 h-8 flex items-center justify-center`}>
                              <Clock className="w-4 h-4 text-gray-700" />
                            </div>
                            <div className="font-semibold text-gray-900 text-xs">All Levels</div>
                            <div className="text-xs text-gray-500">Difficulty</div>
                          </motion.div>
                        </div>
                        <motion.div 
                          className={`
                            mt-auto flex items-center justify-center
                            bg-gradient-to-r ${colorConfig.gradient}
                            text-white font-medium text-sm
                            py-2 px-4 rounded-lg
                            group-hover:shadow-md
                            transition-all duration-300
                          `}
                          whileHover={{ 
                            scale: 1.05,
                            boxShadow: `0 4px 14px ${colorConfig.text.replace('text-', '').replace('-700', '')}40`,
                          }}
                        >
                          <span>Start Learning</span>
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
              );
            })}
          </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                How It Works
              </h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Follow these simple steps to excel in your exams
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                { 
                  step: 1, 
                  title: "Select Subject", 
                  description: "Choose your academic subject to begin your preparation.",
                  color: "from-blue-600 to-cyan-600",
                  icon: BookOpen,
                },
                { 
                  step: 2, 
                  title: "Study Chapters", 
                  description: "Access detailed study materials for each chapter.",
                  color: "from-purple-600 to-pink-600",
                  icon: GraduationCap,
                },
                { 
                  step: 3, 
                  title: "Take Tests", 
                  description: "Practice with targeted tests to master concepts.",
                  color: "from-green-600 to-teal-600",
                  icon: Award,
                },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  className="text-center group"
                >
                  <div className={`
                    w-12 h-12 bg-gradient-to-br ${item.color} rounded-lg
                    flex items-center justify-center text-white font-bold text-lg
                    mx-auto mb-4 shadow-md group-hover:shadow-lg group-hover:scale-105
                    transition-all duration-300
                  `}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
};

export default TestSeries;


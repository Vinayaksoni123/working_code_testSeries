
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { signIn, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    const { error } = await signIn(email, password);
    
    if (error) {
      setError(error.message || "Invalid email or password");
    } else {
      navigate('/');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Navbar /> */}
      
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
              Welcome Back to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">TestPrep Hub</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Sign in to continue your journey towards academic excellence with our expert test preparation resources.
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

      {/* Login Form */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <Card className="border-0 bg-white shadow-sm rounded-xl">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-md">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Welcome Back
                </CardTitle>
                <p className="text-sm text-gray-600">
                  Sign in to continue your test preparation
                </p>
              </CardHeader>
              <CardContent className="p-6">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm"
                  >
                    {error}
                  </motion.div>
                )}
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-10 rounded-md border-gray-300 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                      Password
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-10 rounded-md border-gray-300 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg h-10"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      ) : (
                        "Sign In"
                      )}
                    </Button>
                  </motion.div>
                  <div className="text-center text-sm">
                    <Link to="/signup" className="text-blue-600 hover:underline">
                      Don’t have an account? Sign up
                    </Link>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* <Footer /> */}
    </div>
  );
};

export default Login;



// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { BookOpen, Loader2 } from "lucide-react";
// import { useAuth } from "@/hooks/useAuth";
// import { motion } from "framer-motion";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
  
//   const { signIn, user } = useAuth();
//   const navigate = useNavigate();

//   // Redirect if already authenticated
//   useEffect(() => {
//     if (user) {
//       navigate('/');
//     }
//   }, [user, navigate]);

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);

//     if (!email || !password) {
//       setError("Please fill in all fields");
//       return;
//     }

//     setIsLoading(true);
//     const { error } = await signIn(email, password);
    
//     if (error) {
//       setError(error.message || "Invalid email or password");
//     } else {
//       navigate('/');
//     }
    
//     setIsLoading(false);
//   };

//   return (
//     <div className="min-h-screen w-full bg-gray-50 flex flex-col">
//       <section className="flex-1 w-full h-full">
//         <div className="w-[100vw] h-[100vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
//           {/* Hero Section */}
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6 }}
//             className="relative bg-gradient-to-br from-blue-800 to-indigo-900 rounded-xl p-8 md:p-12 flex items-center justify-center lg:min-h-[calc(100vh-2rem)] w-full "
//           >
//             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-striped-brick.png')] opacity-10"></div>
//             <div className="absolute top-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-amber-400/20 to-yellow-400/20 rounded-full blur-3xl"></div>
//             <div className="absolute bottom-0 right-0 w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"></div>
//             <div className="relative max-w-md text-center lg:text-left">
//               <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-lg text-white text-sm font-medium mb-4 border border-white/20">
//                 <BookOpen className="w-4 h-4 mr-2" />
//                 Swami Vivekanand College
//               </div>
//               <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
//                 Welcome Back to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">TestPrep Hub</span>
//               </h1>
//               <p className="text-base md:text-lg text-white/90 leading-relaxed">
//                 Sign in to continue your journey towards academic excellence with our expert test preparation resources.
//               </p>
//             </div>
//           </motion.div>

//           {/* Login Form */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="w-full max-w-sm mx-auto flex items-center justify-center lg:min-h-[calc(100vh-2rem)]"
//           >
//             <Card className="border-0 bg-white shadow-sm rounded-xl w-full">
//               <CardHeader className="text-center">
//                 <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-md">
//                   <BookOpen className="w-6 h-6 text-white" />
//                 </div>
//                 <CardTitle className="text-2xl font-bold text-gray-900">
//                   Welcome Back
//                 </CardTitle>
//                 <p className="text-sm text-gray-600">
//                   Sign in to continue your test preparation
//                 </p>
//               </CardHeader>
//               <CardContent className="p-6">
//                 {error && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm"
//                   >
//                     {error}
//                   </motion.div>
//                 )}
//                 <form onSubmit={handleLogin} className="space-y-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="email" className="text-sm font-medium text-gray-700">
//                       Email
//                     </Label>
//                     <Input
//                       id="email"
//                       type="email"
//                       placeholder="Enter your email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       required
//                       className="h-10 rounded-md border-gray-300 focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="password" className="text-sm font-medium text-gray-700">
//                       Password
//                     </Label>
//                     <Input
//                       id="password"
//                       type="password"
//                       placeholder="Enter your password"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       required
//                       className="h-10 rounded-md border-gray-300 focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                   <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
//                     <Button
//                       type="submit"
//                       className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg h-10"
//                       disabled={isLoading}
//                     >
//                       {isLoading ? (
//                         <Loader2 className="w-5 h-5 animate-spin mr-2" />
//                       ) : (
//                         "Sign In"
//                       )}
//                     </Button>
//                   </motion.div>
//                   <div className="text-center text-sm">
//                     <Link to="/signup" className="text-blue-600 hover:underline">
//                       Don’t have an account? Sign up
//                     </Link>
//                   </div>
//                 </form>
//               </CardContent>
//             </Card>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Login;



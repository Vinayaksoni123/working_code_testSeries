// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { BookOpen } from "lucide-react";
// import Navbar from "@/components/Navbar";
// import { useAuth } from "@/hooks/useAuth";

// const Signup = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [fullName, setFullName] = useState("");
//   const [enrollmentNumber, setEnrollmentNumber] = useState("");
//   const [year, setYear] = useState("");
//   const [branch, setBranch] = useState("");
//   const [otpToken, setOtpToken] = useState("");
//   const [showOtpVerification, setShowOtpVerification] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
  
//   const { signUp, verifyOtp, user } = useAuth();
//   const navigate = useNavigate();

//   // Redirect if already authenticated
//   useEffect(() => {
//     if (user) {
//       navigate('/');
//     }
//   }, [user, navigate]);

//   const validateEnrollmentNumber = (enrollment: string) => {
//     if (enrollment.length !== 12) return false;
    
//     // Check positions 5 and 6 are characters, rest are numbers
//     const chars = enrollment.split('');
//     const pos5and6AreChars = /[A-Za-z]/.test(chars[4]) && /[A-Za-z]/.test(chars[5]);
//     const restAreNumbers = chars.every((char, index) => {
//       if (index === 4 || index === 5) return true; // Skip positions 5,6 as they should be chars
//       return /[0-9]/.test(char);
//     });
    
//     return pos5and6AreChars && restAreNumbers;
//   };

//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!fullName || !email || !password || !enrollmentNumber || !year || !branch) {
//       return;
//     }

//     if (!validateEnrollmentNumber(enrollmentNumber)) {
//       alert("Enrollment number must be 12 digits with characters at 5th and 6th positions");
//       return;
//     }

//     setIsLoading(true);
//     const { error } = await signUp(email, password, fullName, enrollmentNumber, year, branch);
    
//     if (!error) {
//       setShowOtpVerification(true);
//     }
    
//     setIsLoading(false);
//   };

//   const handleOtpVerification = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!otpToken) {
//       return;
//     }

//     setIsLoading(true);
//     const { error } = await verifyOtp(email, otpToken);
    
//     if (!error) {
//       navigate('/');
//     }
    
//     setIsLoading(false);
//   };

//   if (showOtpVerification) {
//     return (
//       <div className="min-h-screen bg-background">
//         <Navbar />
        
//         <div className="flex items-center justify-center min-h-[80vh] px-4">
//           <Card className="w-full max-w-md">
//             <CardHeader className="text-center">
//               <div className="w-12 h-12 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-lg flex items-center justify-center mx-auto mb-4">
//                 <BookOpen className="w-6 h-6 text-white" />
//               </div>
//               <CardTitle className="text-2xl font-bold">Verify Your Email</CardTitle>
//               <p className="text-muted-foreground">Enter the verification code sent to {email}</p>
//             </CardHeader>
            
//             <CardContent>
//               <form onSubmit={handleOtpVerification} className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="otp">Verification Code</Label>
//                   <Input
//                     id="otp"
//                     type="text"
//                     placeholder="Enter 6-digit code"
//                     value={otpToken}
//                     onChange={(e) => setOtpToken(e.target.value)}
//                     maxLength={6}
//                     required
//                   />
//                 </div>
                
//                 <Button
//                   type="submit"
//                   className="w-full bg-gradient-to-r from-brand-primary to-brand-secondary hover:opacity-90"
//                   size="lg"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? "Verifying..." : "Verify Account"}
//                 </Button>
                
//                 <div className="text-center text-sm">
//                   <button
//                     type="button"
//                     onClick={() => setShowOtpVerification(false)}
//                     className="text-brand-primary hover:underline"
//                   >
//                     Back to signup
//                   </button>
//                 </div>
//               </form>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />
      
//       <div className="flex items-center justify-center min-h-[80vh] px-4">
//         <Card className="w-full max-w-md">
//           <CardHeader className="text-center">
//             <div className="w-12 h-12 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-lg flex items-center justify-center mx-auto mb-4">
//               <BookOpen className="w-6 h-6 text-white" />
//             </div>
//             <CardTitle className="text-2xl font-bold">Create Account</CardTitle>
//             <p className="text-muted-foreground">Start your test preparation journey</p>
//           </CardHeader>
          
//           <CardContent>
//             <form onSubmit={handleSignup} className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="name">Full Name</Label>
//                 <Input
//                   id="name"
//                   type="text"
//                   placeholder="Enter your full name"
//                   value={fullName}
//                   onChange={(e) => setFullName(e.target.value)}
//                   required
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="enrollment">Enrollment Number</Label>
//                 <Input
//                   id="enrollment"
//                   type="text"
//                   placeholder="Enter 12-digit enrollment (chars at 5th,6th pos)"
//                   value={enrollmentNumber}
//                   onChange={(e) => setEnrollmentNumber(e.target.value.toUpperCase())}
//                   maxLength={12}
//                   required
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="year">Year</Label>
//                   <select
//                     id="year"
//                     value={year}
//                     onChange={(e) => setYear(e.target.value)}
//                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
//                     required
//                   >
//                     <option value="">Select Year</option>
//                     <option value="First Year">First Year</option>
//                     <option value="Second Year">Second Year</option>
//                     <option value="Third Year">Third Year</option>
//                     <option value="Fourth Year">Fourth Year</option>
//                   </select>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="branch">Branch</Label>
//                   <select
//                     id="branch"
//                     value={branch}
//                     onChange={(e) => setBranch(e.target.value)}
//                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
//                     required
//                   >
//                     <option value="">Select Branch</option>
//                     <option value="Computer Science">Computer Science</option>
//                     <option value="Information Technology">Information Technology</option>
//                     <option value="Electronics and Communication">Electronics and Communication</option>
//                     <option value="Mechanical Engineering">Mechanical Engineering</option>
//                     <option value="Civil Engineering">Civil Engineering</option>
//                     <option value="Electrical Engineering">Electrical Engineering</option>
//                   </select>
//                 </div>
//               </div>
              
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <Label htmlFor="password">Password</Label>
//                 <Input
//                   id="password"
//                   type="password"
//                   placeholder="Create a password (min 6 characters)"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   minLength={6}
//                   required
//                 />
//               </div>
              
//               <Button
//                 type="submit"
//                 className="w-full bg-gradient-to-r from-brand-primary to-brand-secondary hover:opacity-90"
//                 size="lg"
//                 disabled={isLoading}
//               >
//                 {isLoading ? "Creating Account..." : "Create Account"}
//               </Button>
              
//               <div className="text-center text-sm">
//                 <Link to="/login" className="text-brand-primary hover:underline">
//                   Already have an account? Sign in
//                 </Link>
//               </div>
//             </form>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default Signup;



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

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [enrollmentNumber, setEnrollmentNumber] = useState("");
  const [year, setYear] = useState("");
  const [branch, setBranch] = useState("");
  const [otpToken, setOtpToken] = useState("");
  const [showOtpVerification, setShowOtpVerification] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { signUp, verifyOtp, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const validateEnrollmentNumber = (enrollment: string) => {
    if (enrollment.length !== 12) return false;
    const chars = enrollment.split('');
    const pos5and6AreChars = /[A-Za-z]/.test(chars[4]) && /[A-Za-z]/.test(chars[5]);
    const restAreNumbers = chars.every((char, index) => {
      if (index === 4 || index === 5) return true;
      return /[0-9]/.test(char);
    });
    return pos5and6AreChars && restAreNumbers;
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName || !email || !password || !enrollmentNumber || !year || !branch) {
      setError("Please fill in all fields");
      return;
    }

    if (!validateEnrollmentNumber(enrollmentNumber)) {
      setError("Enrollment number must be 12 digits with characters at 5th and 6th positions");
      return;
    }

    setIsLoading(true);
    const { error } = await signUp(email, password, fullName, enrollmentNumber, year, branch);
    
    if (error) {
      setError(error.message || "An error occurred during signup");
    } else {
      setShowOtpVerification(true);
    }
    
    setIsLoading(false);
  };

  const handleOtpVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!otpToken) {
      setError("Please enter the verification code");
      return;
    }

    setIsLoading(true);
    const { error } = await verifyOtp(email, otpToken);
    
    if (error) {
      setError(error.message || "Invalid or expired verification code");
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
              Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">TestPrep Hub</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Create your account to start your journey towards academic excellence with our expert test preparation resources.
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

      {/* Signup or OTP Verification Form */}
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
                  {showOtpVerification ? "Verify Your Email" : "Create Account"}
                </CardTitle>
                <p className="text-sm text-gray-600">
                  {showOtpVerification
                    ? `Enter the verification code sent to ${email}`
                    : "Start your test preparation journey"}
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
                {showOtpVerification ? (
                  <form onSubmit={handleOtpVerification} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="otp" className="text-sm font-medium text-gray-700">
                        Verification Code
                      </Label>
                      <Input
                        id="otp"
                        type="text"
                        placeholder="Enter 6-digit code"
                        value={otpToken}
                        onChange={(e) => setOtpToken(e.target.value)}
                        maxLength={6}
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
                          "Verify Account"
                        )}
                      </Button>
                    </motion.div>
                    <div className="text-center text-sm">
                      <button
                        type="button"
                        onClick={() => setShowOtpVerification(false)}
                        className="text-blue-600 hover:underline"
                      >
                        Back to Signup
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className="h-10 rounded-md border-gray-300 focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="enrollment" className="text-sm font-medium text-gray-700">
                        Enrollment Number
                      </Label>
                      <Input
                        id="enrollment"
                        type="text"
                        placeholder="Enter 12-digit enrollment number"
                        value={enrollmentNumber}
                        onChange={(e) => setEnrollmentNumber(e.target.value.toUpperCase())}
                        maxLength={12}
                        required
                        className="h-10 rounded-md border-gray-300 focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="year" className="text-sm font-medium text-gray-700">
                          Year
                        </Label>
                        <select
                          id="year"
                          value={year}
                          onChange={(e) => setYear(e.target.value)}
                          className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                          required
                        >
                          <option value="">Select Year</option>
                          <option value="First Year">First Year</option>
                          <option value="Second Year">Second Year</option>
                          <option value="Third Year">Third Year</option>
                          <option value="Fourth Year">Fourth Year</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="branch" className="text-sm font-medium text-gray-700">
                          Branch
                        </Label>
                        <select
                          id="branch"
                          value={branch}
                          onChange={(e) => setBranch(e.target.value)}
                          className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                          required
                        >
                          <option value="">Select Branch</option>
                          <option value="Computer Science">Computer Science</option>
                          <option value="Information Technology">Information Technology</option>
                          <option value="Electronics and Communication">Electronics and Communication</option>
                          <option value="Mechanical Engineering">Mechanical Engineering</option>
                          <option value="Civil Engineering">Civil Engineering</option>
                          <option value="Electrical Engineering">Electrical Engineering</option>
                        </select>
                      </div>
                    </div>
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
                        placeholder="Create a password (min 6 characters)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={6}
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
                          "Create Account"
                        )}
                      </Button>
                    </motion.div>
                    <div className="text-center text-sm">
                      <Link to="/login" className="text-blue-600 hover:underline">
                        Already have an account? Sign in
                      </Link>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* <Footer /> */}
    </div>
  );
};

export default Signup;

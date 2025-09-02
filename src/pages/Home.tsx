


import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card";
import { BrainCircuit, Target, Clock, BarChart, BookOpen, Award, User, CheckCircle, Percent, Rocket, Play, Star, ChevronRight, BookText, Users, Lightbulb, GraduationCap, Video, Bookmark, Layers, FlaskConical, Globe, TrendingUp, Calendar, FileText, HelpCircle, ClipboardCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLiveUsers } from "@/hooks/useLiveUsers";

const Home = () => {
   const { liveUsersCount } = useLiveUsers();
  const [isAnimating, setIsAnimating] = useState(true);
  const statsRef = useRef(null);

  useEffect(() => {
    if (statsRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const counters = statsRef.current.querySelectorAll(".stat-number");
              counters.forEach((counter) => {
                const target = +counter.getAttribute("data-target");
                let count = 0;
                const duration = 2000;
                const increment = target / (duration / 16);

                const updateCounter = () => {
                  if (count < target) {
                    count += increment;
                    if (count > target) count = target;
                    counter.innerHTML = Math.round(count).toLocaleString();
                    requestAnimationFrame(updateCounter);
                  }
                };
                updateCounter();
              });
              observer.disconnect();
            }
          });
        },
        { threshold: 0.5 }
      );
      observer.observe(statsRef.current);
    }
    return () => setIsAnimating(false);
  }, []);

  const testSeries = [
    {
      icon: ClipboardCheck,
      title: "Weekly Test Series",
      description: "Regular assessments with detailed performance analysis to track progress.",
      color: "from-blue-600 to-cyan-600",
      topics: ["Subject-wise Tests", "Performance Analytics", "All India Ranking"],
    },
    {
      icon: Calendar,
      title: "Monthly Mock Exams",
      description: "Full-length exams simulating real test conditions.",
      color: "from-purple-600 to-pink-600",
      topics: ["Exam Simulation", "Time Management", "Comprehensive Evaluation"],
    },
    {
      icon: FileText,
      title: "Subject-wise Tests",
      description: "Targeted tests for deep practice in specific subjects.",
      color: "from-amber-600 to-orange-600",
      topics: ["Chapter-wise Tests", "Concept Clarification", "Detailed Solutions"],
    },
    {
      icon: HelpCircle,
      title: "Previous Year Papers",
      description: "Practice with authentic past exam questions.",
      color: "from-emerald-600 to-teal-600",
      topics: ["Past Papers", "Pattern Recognition", "Important Questions"],
    },
  ];

  const stats = [
    { number: "10000", label: "Students Enrolled", icon: Users },
    { number: "98", label: "Success Rate", icon: TrendingUp },
    { number: "500", label: "Test Series", icon: FileText },
    { number: "50", label: "Expert Instructors", icon: Award },
  ];

  const features = [
    {
      icon: BarChart,
      title: "Performance Analytics",
      description: "In-depth insights into your strengths and areas for improvement.",
    },
    {
      icon: Clock,
      title: "Flexible Testing",
      description: "Access tests anytime with our 24/7 platform.",
    },
    {
      icon: Percent,
      title: "All India Ranking",
      description: "Compare your performance with students nationwide.",
    },
    {
      icon: Award,
      title: "Certification",
      description: "Earn certificates to showcase your achievements.",
    },
  ];

  const subjects = [
    { name: "Mathematics", color: "bg-blue-100 text-blue-800" },
    { name: "Physics", color: "bg-red-100 text-red-800" },
    { name: "Chemistry", color: "bg-green-100 text-green-800" },
    { name: "Biology", color: "bg-purple-100 text-purple-800" },
    { name: "Computer Science", color: "bg-amber-100 text-amber-800" },
    { name: "English", color: "bg-indigo-100 text-indigo-800" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased">
      <Navbar />
       <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-24 right-6 z-40"
      >
        <div className="bg-card/90 backdrop-blur-md border border-border rounded-full px-4 py-2 shadow-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-foreground">
              {liveUsersCount} students online
            </span>
          </div>
        </div>
      </motion.div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/white-diamond.png')] opacity-10"></div>
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <motion.div
            className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-gradient-to-r from-amber-400/30 to-yellow-400/30 rounded-full blur-3xl"
            animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.8, 0.6] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.7, 0.5] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left space-y-6">
              <motion.div
                className="inline-flex items-center bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Award className="w-5 h-5 mr-2 text-amber-400" />
                <span className="text-white font-semibold text-sm">Swami Vivekanand College of Institutions</span>
              </motion.div>

              <motion.h1
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Excel with <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">
                  Swami Vivekanand Test Series
                </span>
              </motion.h1>

              <motion.p
                className="text-lg md:text-xl text-blue-100 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Master your exams with expertly designed test series, personalized analytics, and comprehensive resources tailored for success.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center"
                  asChild
                >
                  <Link to="/tests">
                    <FileText className="mr-2 h-6 w-6" /> Start Practicing
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-8 py-6 text-lg border-2 border-white/30 hover:border-white/50 hover:bg-white/10 rounded-xl backdrop-blur-sm text-white flex items-center"
                  asChild
                >
                  <Link to="/demo">
                    <Play className="mr-2 h-6 w-6" /> Watch Demo
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                className="grid grid-cols-2 gap-4 mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {[
                  { icon: CheckCircle, text: "In-Depth Solutions" },
                  { icon: Users, text: "Expert Guidance" },
                  { icon: Award, text: "Achievement Certificates" },
                  { icon: BarChart, text: "Progress Tracking" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center text-blue-100 text-sm md:text-base">
                    <item.icon className="w-5 h-5 mr-3 text-amber-400 flex-shrink-0" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              className="relative lg:w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-3 border border-white/20 shadow-2xl overflow-hidden w-[110%]">
                <img
                  src="https://s29814.pcdn.co/wp-content/uploads/2022/12/shutterstock_1847661151.jpg.optimal.jpg  "
                  alt="Students studying with focus"
                  className="rounded-xl w-full h-auto object-cover"
                />
                <motion.div
                  className="absolute -top-3 -right-3 bg-gradient-to-r from-blue-600 to-cyan-600 p-3 rounded-xl shadow-lg"
                  animate={isAnimating ? { y: [0, -10, 0] } : {}}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="flex items-center">
                    <Target className="w-5 h-5 text-white mr-2" />
                    <span className="text-white font-semibold text-sm">Exam Focused</span>
                  </div>
                </motion.div>
                <motion.div
                  className="absolute -bottom-3 -left-3 bg-gradient-to-r from-amber-500 to-yellow-500 p-3 rounded-xl shadow-lg"
                  animate={isAnimating ? { y: [0, 10, 0] } : {}}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                >
                  <div className="flex items-center">
                    <BrainCircuit className="w-5 h-5 text-white mr-2" />
                    <span className="text-white font-semibold text-sm">Smart Analytics</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full text-gray-100">
            <path
              fill="currentColor"
              fillOpacity="1"
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                  <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 mx-auto">
                    <stat.icon className="w-4 h-4 md:w-6 md:h-6 text-white" />
                  </div>
                  <div className="text-2xl md:text-4xl font-bold text-gray-900 mb-1 md:mb-2 tracking-tight stat-number" data-target={stat.number}>
                    0
                  </div>
                  <div className="text-gray-600 font-medium text-xs md:text-sm uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Test Series Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Test Series</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive test series designed to help you excel in your exams with regular practice and detailed feedback.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {testSeries.map((series, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="relative group hover:shadow-xl transition-all duration-500 bg-white border-0 h-full overflow-hidden rounded-xl md:rounded-2xl">
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${series.color}`}></div>
                  <CardContent className="p-6 md:p-8 h-full flex flex-col">
                    <div className={`w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center mb-4 md:mb-6 bg-gradient-to-br ${series.color.replace('from-', 'from-').replace('to-', 'to-')} bg-opacity-10`}>
                      <series.icon className={`w-5 h-5 md:w-6 md:h-6 bg-gradient-to-r ${series.color} text-transparent bg-clip-text`} />
                    </div>
                    <CardTitle className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-gray-900">{series.title}</CardTitle>
                    <p className="text-gray-600 mb-4 md:mb-6 text-sm md:text-base">
                      {series.description}
                    </p>
                    <ul className="space-y-1 md:space-y-2 mb-4 md:mb-6 flex-grow">
                      {series.topics.map((topic, i) => (
                        <li key={i} className="flex items-center text-gray-600 text-sm">
                          <CheckCircle className="w-3 h-3 md:w-4 md:h-4 mr-2 text-blue-500 flex-shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                    <Button className="mt-auto w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-lg text-sm md:text-base" asChild>
                      <Link to={`/test-series/${series.title.toLowerCase().replace(/\s+/g, '-')}`}>
                        View Tests <ChevronRight className="ml-2 h-3 w-3 md:h-4 md:w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Covered Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
              Subjects <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Covered</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our test series cover all major subjects with comprehensive question banks and detailed solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {subjects.map((subject, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-4 md:p-6 text-center shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
              >
                <div className={`w-12 h-12 md:w-16 md:h-16 ${subject.color} rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4`}>
                  <BookOpen className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm md:text-base">{subject.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Our Test Series</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Designed by educational experts to maximize your exam preparation and performance.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start bg-white p-6 md:p-8 rounded-xl md:rounded-2xl shadow-sm border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
              >
                <div className="flex-shrink-0 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg p-3 md:p-4 mr-4 md:mr-6">
                  <feature.icon className="w-5 h-5 md:w-7 md:h-7 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-white">
              Ready to Excel in Your Exams?
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed">
              Join thousands of students who have already improved their scores with our test series.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-white text-white text-base md:text-lg font-semibold rounded-xl shadow-lg hover:text-black"
                  asChild
                >
                  <Link to="/signup">Get Started Now</Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="px-6 py-5 text-base md:text-lg border-2 border-white text-white hover:bg-white/10 rounded-xl"
                  asChild
                >
                  <Link to="/pricing">View Pricing</Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;

// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card";
// import { BrainCircuit, Target, Clock, BarChart, BookOpen, Award, User, CheckCircle, Percent, Rocket, Play, Star, ChevronRight, BookText, Users, Lightbulb, GraduationCap, Video, Bookmark, Layers, FlaskConical, Globe, TrendingUp, Calendar, FileText, HelpCircle, ClipboardCheck } from "lucide-react";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import { motion } from "framer-motion";
// import { useEffect, useRef, useState } from "react";

// const Home = () => {
//   const [isAnimating, setIsAnimating] = useState(true);
//   const statsRef = useRef(null);

//   useEffect(() => {
//     if (statsRef.current) {
//       const observer = new IntersectionObserver(
//         (entries) => {
//           entries.forEach((entry) => {
//             if (entry.isIntersecting) {
//               const counters = statsRef.current.querySelectorAll(".stat-number");
//               counters.forEach((counter) => {
//                 const target = +counter.getAttribute("data-target");
//                 let count = 0;
//                 const duration = 2000;
//                 const increment = target / (duration / 16);

//                 const updateCounter = () => {
//                   if (count < target) {
//                     count += increment;
//                     if (count > target) count = target;
//                     counter.innerHTML = Math.round(count).toLocaleString();
//                     requestAnimationFrame(updateCounter);
//                   }
//                 };
//                 updateCounter();
//               });
//               observer.disconnect();
//             }
//           });
//         },
//         { threshold: 0.5 }
//       );
//       observer.observe(statsRef.current);
//     }
//     return () => setIsAnimating(false);
//   }, []);

//   const testSeries = [
//     {
//       icon: ClipboardCheck,
//       title: "Weekly Test Series",
//       description: "Regular assessments with detailed performance analysis to track progress.",
//       color: "from-blue-600 to-cyan-600",
//       topics: ["Subject-wise Tests", "Performance Analytics", "All India Ranking"],
//     },
//     {
//       icon: Calendar,
//       title: "Monthly Mock Exams",
//       description: "Full-length exams simulating real test conditions.",
//       color: "from-purple-600 to-pink-600",
//       topics: ["Exam Simulation", "Time Management", "Comprehensive Evaluation"],
//     },
//     {
//       icon: FileText,
//       title: "Subject-wise Tests",
//       description: "Targeted tests for deep practice in specific subjects.",
//       color: "from-amber-600 to-orange-600",
//       topics: ["Chapter-wise Tests", "Concept Clarification", "Detailed Solutions"],
//     },
//     {
//       icon: HelpCircle,
//       title: "Previous Year Papers",
//       description: "Practice with authentic past exam questions.",
//       color: "from-emerald-600 to-teal-600",
//       topics: ["Past Papers", "Pattern Recognition", "Important Questions"],
//     },
//   ];

//   const stats = [
//     { number: "10000", label: "Students Enrolled", icon: Users },
//     { number: "98", label: "Success Rate", icon: TrendingUp },
//     { number: "500", label: "Test Series", icon: FileText },
//     { number: "50", label: "Expert Instructors", icon: Award },
//   ];

//   const features = [
//     {
//       icon: BarChart,
//       title: "Performance Analytics",
//       description: "In-depth insights into your strengths and areas for improvement.",
//     },
//     {
//       icon: Clock,
//       title: "Flexible Testing",
//       description: "Access tests anytime with our 24/7 platform.",
//     },
//     {
//       icon: Percent,
//       title: "All India Ranking",
//       description: "Compare your performance with students nationwide.",
//     },
//     {
//       icon: Award,
//       title: "Certification",
//       description: "Earn certificates to showcase your achievements.",
//     },
//   ];

//   const subjects = [
//     { name: "Mathematics", color: "bg-blue-100 text-blue-800" },
//     { name: "Physics", color: "bg-red-100 text-red-800" },
//     { name: "Chemistry", color: "bg-green-100 text-green-800" },
//     { name: "Biology", color: "bg-purple-100 text-purple-800" },
//     { name: "Computer Science", color: "bg-amber-100 text-amber-800" },
//     { name: "English", color: "bg-indigo-100 text-indigo-800" },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-100 font-sans antialiased">
//       <Navbar />

//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-br from-blue-900 to-indigo-900 overflow-hidden">
//         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/white-diamond.png')] opacity-10"></div>
//         <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
//           <motion.div
//             className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-gradient-to-r from-amber-400/30 to-yellow-400/30 rounded-full blur-3xl"
//             animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.8, 0.6] }}
//             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//           />
//           <motion.div
//             className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"
//             animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.7, 0.5] }}
//             transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
//           />
//         </div>

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
//             <div className="text-center lg:text-left space-y-6">
//               <motion.div
//                 className="inline-flex items-center bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20 mb-4"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6 }}
//               >
//                 <Award className="w-5 h-5 mr-2 text-amber-400" />
//                 <span className="text-white font-semibold text-sm">Swami Vivekanand College of Institutions</span>
//               </motion.div>

//               <motion.h1
//                 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.1 }}
//               >
//                 Excel with <br />
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">
//                   Swami Vivekanand Test Series
//                 </span>
//               </motion.h1>

//               <motion.p
//                 className="text-lg md:text-xl text-blue-100 max-w-xl mx-auto lg:mx-0 leading-relaxed"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.2 }}
//               >
//                 Master your exams with expertly designed test series, personalized analytics, and comprehensive resources tailored for success.
//               </motion.p>

//               <motion.div
//                 className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.3 }}
//               >
//                 <Button
//                   size="lg"
//                   className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center"
//                   asChild
//                 >
//                   <Link to="/tests">
//                     <FileText className="mr-2 h-6 w-6" /> Start Practicing
//                   </Link>
//                 </Button>
//                 <Button
//                   size="lg"
//                   variant="outline"
//                   className="px-8 py-6 text-lg border-2 border-white/30 hover:border-white/50 hover:bg-white/10 rounded-xl backdrop-blur-sm text-white flex items-center"
//                   asChild
//                 >
//                   <Link to="/demo">
//                     <Play className="mr-2 h-6 w-6" /> Watch Demo
//                   </Link>
//                 </Button>
//               </motion.div>

//               <motion.div
//                 className="grid grid-cols-2 gap-4 mt-6"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.4 }}
//               >
//                 {[
//                   { icon: CheckCircle, text: "In-Depth Solutions" },
//                   { icon: Users, text: "Expert Guidance" },
//                   { icon: Award, text: "Achievement Certificates" },
//                   { icon: BarChart, text: "Progress Tracking" },
//                 ].map((item, index) => (
//                   <div key={index} className="flex items-center text-blue-100 text-sm md:text-base">
//                     <item.icon className="w-5 h-5 mr-3 text-amber-400 flex-shrink-0" />
//                     <span>{item.text}</span>
//                   </div>
//                 ))}
//               </motion.div>
//             </div>

//             <motion.div
//               className="relative lg:w-full"
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.6, delay: 0.3 }}
//             >
//               <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-3 border border-white/20 shadow-2xl overflow-hidden">
//                 <img
//                   src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
//                   alt="Students studying with focus"
//                   className="rounded-xl w-full h-auto object-cover"
//                 />
//                 <motion.div
//                   className="absolute -top-3 -right-3 bg-gradient-to-r from-blue-600 to-cyan-600 p-3 rounded-xl shadow-lg"
//                   animate={isAnimating ? { y: [0, -10, 0] } : {}}
//                   transition={{ duration: 3, repeat: Infinity }}
//                 >
//                   <div className="flex items-center">
//                     <Target className="w-5 h-5 text-white mr-2" />
//                     <span className="text-white font-semibold text-sm">Exam Focused</span>
//                   </div>
//                 </motion.div>
//                 <motion.div
//                   className="absolute -bottom-3 -left-3 bg-gradient-to-r from-amber-500 to-yellow-500 p-3 rounded-xl shadow-lg"
//                   animate={isAnimating ? { y: [0, 10, 0] } : {}}
//                   transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
//                 >
//                   <div className="flex items-center">
//                     <BrainCircuit className="w-5 h-5 text-white mr-2" />
//                     <span className="text-white font-semibold text-sm">Smart Analytics</span>
//                   </div>
//                 </motion.div>
//               </div>
//             </motion.div>
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 w-full">
//           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full text-gray-100">
//             <path
//               fill="currentColor"
//               fillOpacity="1"
//               d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
//             ></path>
//           </svg>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-12 md:py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//             {stats.map((stat, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 className="text-center"
//               >
//                 <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
//                   <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 mx-auto">
//                     <stat.icon className="w-4 h-4 md:w-6 md:h-6 text-white" />
//                   </div>
//                   <div className="text-2xl md:text-4xl font-bold text-gray-900 mb-1 md:mb-2 tracking-tight stat-number" data-target={stat.number}>
//                     0
//                   </div>
//                   <div className="text-gray-600 font-medium text-xs md:text-sm uppercase tracking-wider">
//                     {stat.label}
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Test Series Section */}
//       <section className="py-16 md:py-24 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-center mb-12 md:mb-20"
//           >
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
//               Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Test Series</span>
//             </h2>
//             <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//               Comprehensive test series designed to help you excel in your exams with regular practice and detailed feedback.
//             </p>
//           </motion.div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
//             {testSeries.map((series, index) => (
//               <motion.div
//                 key={index}
//                 whileHover={{ y: -8 }}
//                 transition={{ duration: 0.3 }}
//               >
//                 <Card className="relative group hover:shadow-xl transition-all duration-500 bg-white border-0 h-full overflow-hidden rounded-xl md:rounded-2xl">
//                   <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${series.color}`}></div>
//                   <CardContent className="p-6 md:p-8 h-full flex flex-col">
//                     <div className={`w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center mb-4 md:mb-6 bg-gradient-to-br ${series.color.replace('from-', 'from-').replace('to-', 'to-')} bg-opacity-10`}>
//                       <series.icon className={`w-5 h-5 md:w-6 md:h-6 bg-gradient-to-r ${series.color} text-transparent bg-clip-text`} />
//                     </div>
//                     <CardTitle className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-gray-900">{series.title}</CardTitle>
//                     <p className="text-gray-600 mb-4 md:mb-6 text-sm md:text-base">
//                       {series.description}
//                     </p>
//                     <ul className="space-y-1 md:space-y-2 mb-4 md:mb-6 flex-grow">
//                       {series.topics.map((topic, i) => (
//                         <li key={i} className="flex items-center text-gray-600 text-sm">
//                           <CheckCircle className="w-3 h-3 md:w-4 md:h-4 mr-2 text-blue-500 flex-shrink-0" />
//                           {topic}
//                         </li>
//                       ))}
//                     </ul>
//                     <Button className="mt-auto w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-lg text-sm md:text-base" asChild>
//                       <Link to={`/test-series/${series.title.toLowerCase().replace(/\s+/g, '-')}`}>
//                         View Tests <ChevronRight className="ml-2 h-3 w-3 md:h-4 md:w-4" />
//                       </Link>
//                     </Button>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Subjects Covered Section */}
//       <section className="py-16 md:py-24 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-center mb-12 md:mb-16"
//           >
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
//               Subjects <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Covered</span>
//             </h2>
//             <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//               Our test series cover all major subjects with comprehensive question banks and detailed solutions.
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
//             {subjects.map((subject, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white rounded-xl p-4 md:p-6 text-center shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
//               >
//                 <div className={`w-12 h-12 md:w-16 md:h-16 ${subject.color} rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4`}>
//                   <BookOpen className="w-6 h-6 md:w-8 md:h-8" />
//                 </div>
//                 <h3 className="font-semibold text-gray-900 text-sm md:text-base">{subject.name}</h3>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-16 md:py-24 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-center mb-12 md:mb-20"
//           >
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
//               Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Our Test Series</span>
//             </h2>
//             <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//               Designed by educational experts to maximize your exam preparation and performance.
//             </p>
//           </motion.div>

//           <div className="grid md:grid-cols-2 gap-6 md:gap-8">
//             {features.map((feature, index) => (
//               <motion.div 
//                 key={index}
//                 className="flex items-start bg-white p-6 md:p-8 rounded-xl md:rounded-2xl shadow-sm border border-gray-100"
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 whileHover={{ scale: 1.02, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
//               >
//                 <div className="flex-shrink-0 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg p-3 md:p-4 mr-4 md:mr-6">
//                   <feature.icon className="w-5 h-5 md:w-7 md:h-7 text-blue-600" />
//                 </div>
//                 <div>
//                   <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-gray-900">{feature.title}</h3>
//                   <p className="text-gray-600 leading-relaxed text-sm md:text-base">
//                     {feature.description}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-indigo-700">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-white">
//               Ready to Excel in Your Exams?
//             </h2>
//             <p className="text-lg md:text-xl text-blue-100 mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed">
//               Join thousands of students who have already improved their scores with our test series.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Button
//                   size="lg"
//                   className="bg-white text-white text-base md:text-lg font-semibold rounded-xl shadow-lg hover:text-black"
//                   asChild
//                 >
//                   <Link to="/signup">Get Started Now</Link>
//                 </Button>
//               </motion.div>
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Button
//                   size="lg"
//                   variant="outline"
//                   className="px-6 py-5 text-base md:text-lg border-2 border-white text-white hover:bg-white/10 rounded-xl"
//                   asChild
//                 >
//                   <Link to="/pricing">View Pricing</Link>
//                 </Button>
//               </motion.div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default Home; 
  // es home ko https://reactbits.dev/  es link ke andar se jo bhi acha effect dikhe usko set karke esma add karo

// import Navbar from "@/components/Navbar";
// import { Card, CardContent } from "@/components/ui/card";
// import { Target, Users, Award, BookOpen } from "lucide-react";

// const About = () => {
//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />
      
//       <section className="py-20">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h1 className="text-4xl font-bold mb-6">About TestPrep Hub</h1>
//           <p className="text-xl text-muted-foreground mb-12">
//             Your comprehensive platform for college test preparation and skill development.
//           </p>
          
//           <div className="grid md:grid-cols-2 gap-8 mb-16">
//             <Card>
//               <CardContent className="p-8 text-center">
//                 <Target className="w-12 h-12 text-brand-primary mx-auto mb-4" />
//                 <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
//                 <p className="text-muted-foreground">
//                   To provide accessible, high-quality test preparation resources that help students excel in their academic and professional journeys.
//                 </p>
//               </CardContent>
//             </Card>
            
//             <Card>
//               <CardContent className="p-8 text-center">
//                 <Award className="w-12 h-12 text-brand-primary mx-auto mb-4" />
//                 <h3 className="text-xl font-semibold mb-4">Our Vision</h3>
//                 <p className="text-muted-foreground">
//                   To become the leading platform for test preparation, empowering students with knowledge and confidence.
//                 </p>
//               </CardContent>
//             </Card>
//           </div>
          
//           <div className="text-center">
//             <h2 className="text-3xl font-bold mb-8">Why Choose Us?</h2>
//             <div className="grid md:grid-cols-3 gap-8">
//               <div>
//                 <BookOpen className="w-8 h-8 text-brand-primary mx-auto mb-4" />
//                 <h3 className="font-semibold mb-2">Expert Content</h3>
//                 <p className="text-muted-foreground">Questions designed by subject matter experts</p>
//               </div>
//               <div>
//                 <Users className="w-8 h-8 text-brand-primary mx-auto mb-4" />
//                 <h3 className="font-semibold mb-2">Community</h3>
//                 <p className="text-muted-foreground">Join thousands of successful students</p>
//               </div>
//               <div>
//                 <Target className="w-8 h-8 text-brand-primary mx-auto mb-4" />
//                 <h3 className="font-semibold mb-2">Results</h3>
//                 <p className="text-muted-foreground">Proven track record of student success</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default About;


import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Award, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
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
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">TestPrep Hub</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Your trusted platform for college test preparation, empowering students with expert resources and personalized learning.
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

      {/* Main Content */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mission and Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
            {[
              {
                title: 'Our Mission',
                description: 'To provide accessible, high-quality test preparation resources that help students excel in their academic and professional journeys.',
                icon: Target,
                gradient: 'from-blue-600 to-cyan-600',
                light: 'bg-blue-50',
              },
              {
                title: 'Our Vision',
                description: 'To become the leading platform for test preparation, empowering students with knowledge and confidence.',
                icon: Award,
                gradient: 'from-amber-500 to-yellow-500',
                light: 'bg-amber-50',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
              >
                <Card className="border-0 bg-white shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
                  <CardContent className="p-6 text-center">
                    <div className={`w-12 h-12 bg-gradient-to-br ${item.gradient} rounded-lg flex items-center justify-center mx-auto mb-4 shadow-md`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Why Choose Us */}
          <div className="text-center">
            <motion.h2
              className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">TestPrep Hub</span>
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Discover the reasons why students trust us for their academic success.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  title: 'Expert Content',
                  description: 'Questions and study materials crafted by subject matter experts.',
                  icon: BookOpen,
                  gradient: 'from-green-600 to-teal-600',
                  light: 'bg-green-50',
                },
                {
                  title: 'Community',
                  description: 'Join thousands of students on their path to success.',
                  icon: Users,
                  gradient: 'from-purple-600 to-pink-600',
                  light: 'bg-purple-50',
                },
                {
                  title: 'Proven Results',
                  description: 'A track record of helping students achieve their goals.',
                  icon: Target,
                  gradient: 'from-red-600 to-orange-600',
                  light: 'bg-red-50',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                >
                  <div className="p-5 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 text-center">
                    <div className={`w-10 h-10 bg-gradient-to-br ${item.gradient} rounded-lg flex items-center justify-center mx-auto mb-4 shadow-md`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

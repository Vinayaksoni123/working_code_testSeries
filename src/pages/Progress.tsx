// import { useEffect, useState } from 'react';
// import { useAuth } from '@/hooks/useAuth';
// import { supabase } from '@/integrations/supabase/client';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Progress as ProgressBar } from '@/components/ui/progress';
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
// import { format } from 'date-fns';
// import { TrendingUp, Calendar, Target, Clock, BookOpen, Trophy, Award } from 'lucide-react';
// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';

// interface TestAttempt {
//   id: string;
//   topic_id: string;
//   difficulty: string;
//   score: number;
//   total_questions: number;
//   time_taken_seconds: number;
//   created_at: string;
//   topics?: {
//     name: string;
//   } | null;
// }

// interface QuestionDetail {
//   id: string;
//   question: string;
//   options: string[];
//   correct_answer: string;
//   user_answer: string | null;
//   is_correct: boolean;
//   explanation?: string;
// }

// const Progress = () => {
//   const { user } = useAuth();
//   const [attempts, setAttempts] = useState<TestAttempt[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState({
//     totalTests: 0,
//     avgScore: 0,
//     bestScore: 0,
//     totalTimeSpent: 0
//   });
//   const [expandedAttempts, setExpandedAttempts] = useState<Set<string>>(new Set());
//   const [questionDetails, setQuestionDetails] = useState<Record<string, QuestionDetail[]>>({});
//   const fetchQuestionDetails = async (attemptId: string) => {
//     try {
//       console.log('Fetching details for attempt:', attemptId);
      
//       // Fetch attempt data with questions and answers
//       const { data: attemptData, error } = await supabase
//         .from('test_attempts')
//         .select(`
//           id,
//           questions_data,
//           answers_data
//         `)
//         .eq('id', attemptId)
//         .single();

//       if (error) {
//         console.error('Error fetching attempt:', error);
//         throw error;
//       }
      
//       if (!attemptData) {
//         console.error('No attempt data found');
//         return;
//       }

//       console.log('Raw attempt data:', attemptData);

//       // Parse questions_data and answers_data
//       let questions: any[] = [];
//       let answers: any[] = [];

//       try {
//         // Handle questions_data
//         if (typeof attemptData.questions_data === 'string') {
//           questions = JSON.parse(attemptData.questions_data);
//         } else if (Array.isArray(attemptData.questions_data)) {
//           questions = attemptData.questions_data;
//         }

//         // Handle answers_data
//         if (typeof attemptData.answers_data === 'string') {
//           answers = JSON.parse(attemptData.answers_data);
//         } else if (Array.isArray(attemptData.answers_data)) {
//           answers = attemptData.answers_data;
//         }
//       } catch (e) {
//         console.error('Error parsing data:', e);
//         return;
//       }

//       // Create answer lookup map (robust: supports array or object shapes and several field names)
//       const answerMap = new Map<string, string | null>();

//       const normalizeAnswerValue = (val: any) => {
//         if (val == null) return null;
//         if (typeof val === 'string') return val;
//         // sometimes stored as { selected_option: 'A' } or { selectedOption: 'a' } or { answer: '...' }
//         if (typeof val === 'object') {
//           return val.selected_option ?? val.selectedOption ?? val.user_answer ?? val.userAnswer ?? val.user_answer ?? val.userAnswer ?? val.answer ?? val.value ?? null;
//         }
//         return String(val);
//       };

//       if (Array.isArray(answers)) {
//         answers.forEach((ans: any) => {
//           if (!ans) return;
//           const qid = ans.question_id ?? ans.id ?? ans.questionId ?? ans.question_id;
//           const raw = normalizeAnswerValue(ans.selected_option ?? ans.user_answer ?? ans.answer ?? ans.value ?? ans);
//           if (qid) answerMap.set(qid, raw ?? null);
//         });
//       } else if (answers && typeof answers === 'object') {
//         // answers might be an object mapping questionId -> answer or -> { selected_option }
//         Object.entries(answers).forEach(([qid, val]) => {
//           const raw = normalizeAnswerValue(val);
//           answerMap.set(qid, raw ?? null);
//         });
//       }

//       console.log('Answer map:', [...answerMap.entries()]);

//       // Process questions into the correct format
//       const processedDetails: QuestionDetail[] = questions.map((q: any) => {
//         // find user answer by multiple possible question id keys
//         const user_answer_raw = answerMap.get(q.id) ?? answerMap.get(q.question_id) ?? answerMap.get(String(q.id)) ?? null;

//         // If user_answer is a single-letter option (A/B/C/D), convert it to the option text using available option fields
//         let resolvedUserAnswer: string | null = null;
//         if (user_answer_raw != null) {
//           const ua = String(user_answer_raw).trim();
//           if (/^[A-D]$/i.test(ua)) {
//             const mapping: Record<string, string> = {
//               A: q.option_a ?? q.options?.A ?? '',
//               B: q.option_b ?? q.options?.B ?? '',
//               C: q.option_c ?? q.options?.C ?? '',
//               D: q.option_d ?? q.options?.D ?? ''
//             };
//             resolvedUserAnswer = mapping[ua.toUpperCase()] || ua;
//           } else {
//             resolvedUserAnswer = ua;
//           }
//         }

//         // Determine correct answer text similarly (if stored as letter, map to option text)
//         let correct_answer_text = (q.correct_answer ?? '').toString().trim();
//         if (/^[A-D]$/i.test(correct_answer_text)) {
//           const mapping: Record<string, string> = {
//             A: q.option_a ?? q.options?.A ?? '',
//             B: q.option_b ?? q.options?.B ?? '',
//             C: q.option_c ?? q.options?.C ?? '',
//             D: q.option_d ?? q.options?.D ?? ''
//           };
//           correct_answer_text = mapping[correct_answer_text.toUpperCase()] || correct_answer_text;
//         }

//         const answer_trimmed = resolvedUserAnswer?.trim() ?? '';
//         const correct_trimmed = correct_answer_text?.trim() ?? '';

//         const is_correct = answer_trimmed !== '' && answer_trimmed.toLowerCase() === correct_trimmed.toLowerCase();

//         console.log('Processing question:', {
//           id: q.id,
//           raw_user_answer: user_answer_raw,
//           resolvedUserAnswer,
//           correct_answer_text,
//           is_correct
//         });

//         const optionsArray: string[] = [
//           q.option_a ?? q.options?.A ?? null,
//           q.option_b ?? q.options?.B ?? null,
//           q.option_c ?? q.options?.C ?? null,
//           q.option_d ?? q.options?.D ?? null
//         ].filter(Boolean) as string[];

//         // If question has an `options` array already, prefer that
//         const finalOptions = Array.isArray(q.options) && q.options.length ? q.options : optionsArray;

//         return {
//           id: q.id,
//           question: q.question_text || q.question || '',
//           options: finalOptions,
//           correct_answer: correct_answer_text,
//           user_answer: resolvedUserAnswer,
//           is_correct: is_correct,
//           explanation: q.explanation || ''
//         };
//       });

//       // Update the state with processed details
//       setQuestionDetails(prev => ({
//         ...prev,
//         [attemptId]: processedDetails
//       }));
      
//       console.log('Processed question details:', processedDetails);
//     } catch (error) {
//       console.error('Error fetching question details:', error);
//       setQuestionDetails(prev => ({
//         ...prev,
//         [attemptId]: []
//       }));
//     }
//   };

//   const toggleAttemptExpansion = async (attemptId: string) => {
//     const newExpanded = new Set(expandedAttempts);
//     if (newExpanded.has(attemptId)) {
//       newExpanded.delete(attemptId);
//     } else {
//       newExpanded.add(attemptId);
//       // Always refetch to ensure latest data
//       await fetchQuestionDetails(attemptId);
//     }
//     setExpandedAttempts(newExpanded);
//   };

//   useEffect(() => {
//     if (user) {
//       fetchTestAttempts();
//     }
//   }, [user]);

//   const fetchTestAttempts = async () => {
//     try {
//       const { data, error } = await supabase
//         .from('test_attempts')
//         .select(`
//           id,
//           topic_id,
//           difficulty,
//           score,
//           total_questions,
//           time_taken_seconds,
//           created_at,
//           questions_data,
//           answers_data
//         `)
//         .eq('user_id', user?.id)
//         .order('created_at', { ascending: false });

//       // Fetch topic names separately
//       const topicIds = [...new Set(data?.map(attempt => attempt.topic_id) || [])];
//       const { data: topicsData } = await supabase
//         .from('topics')
//         .select('id, name')
//         .in('id', topicIds);

//       const attemptsWithTopics = data?.map(attempt => ({
//         ...attempt,
//         topics: topicsData?.find(topic => topic.id === attempt.topic_id) || null
//       })) || [];

//       if (error) throw error;

//       setAttempts(attemptsWithTopics);
//       calculateStats(attemptsWithTopics);
//     } catch (error) {
//       console.error('Error fetching test attempts:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const calculateStats = (attempts: TestAttempt[]) => {
//     if (attempts.length === 0) {
//       setStats({ totalTests: 0, avgScore: 0, bestScore: 0, totalTimeSpent: 0 });
//       return;
//     }

//     const totalScore = attempts.reduce((sum, attempt) => {
//       const percentage = (attempt.score / attempt.total_questions) * 100;
//       return sum + percentage;
//     }, 0);

//     const avgScore = totalScore / attempts.length;
//     const bestScore = Math.max(...attempts.map(attempt =>
//       (attempt.score / attempt.total_questions) * 100
//     ));
//     const totalTimeSpent = attempts.reduce((sum, attempt) => sum + attempt.time_taken_seconds, 0);

//     setStats({
//       totalTests: attempts.length,
//       avgScore: Math.round(avgScore),
//       bestScore: Math.round(bestScore),
//       totalTimeSpent
//     });
//   };

//   const formatTime = (seconds: number) => {
//     const hours = Math.floor(seconds / 3600);
//     const minutes = Math.floor((seconds % 3600) / 60);
//     if (hours > 0) {
//       return `${hours}h ${minutes}m`;
//     }
//     return `${minutes}m`;
//   };

//   const getChartData = () => {
//     return attempts
//       .slice()
//       .reverse()
//       .map((attempt, index) => ({
//         test: index + 1,
//         score: Math.round((attempt.score / attempt.total_questions) * 100),
//         date: format(new Date(attempt.created_at), 'MMM dd'),
//         topic: attempt.topics?.name || 'Unknown',
//         difficulty: attempt.difficulty
//       }));
//   };

//   const getDifficultyColor = (difficulty: string) => {
//     switch (difficulty.toLowerCase()) {
//       case 'basic': return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300';
//       case 'intermediate': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300';
//       case 'advanced': return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300';
//       default: return 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-950 dark:text-slate-300';
//     }
//   };

//   const getScoreColor = (score: number) => {
//     if (score >= 80) return 'text-emerald-600 dark:text-emerald-400';
//     if (score >= 60) return 'text-amber-600 dark:text-amber-400';
//     return 'text-red-600 dark:text-red-400';
//   };

//   const getScoreIcon = (score: number) => {
//     if (score >= 90) return <Trophy className="h-4 w-4 text-yellow-500" />;
//     if (score >= 80) return <Award className="h-4 w-4 text-emerald-500" />;
//     if (score >= 60) return <Target className="h-4 w-4 text-amber-500" />;
//     return <Target className="h-4 w-4 text-red-500" />;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-background">
//         <Navbar />
//         <main className="container mx-auto px-4 py-8">
//           <div className="flex justify-center items-center h-64">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
//           </div>
//         </main>
//         <Footer />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />
//       <main className="container mx-auto px-4 py-8">
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
//             Your Progress Dashboard
//           </h1>
//           <p className="text-lg text-muted-foreground">Track your test performance and improvements over time</p>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <Card className="hover:shadow-lg transition-shadow duration-300">
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-muted-foreground mb-1">Total Tests</p>
//                   <p className="text-3xl font-bold text-foreground">{stats.totalTests}</p>
//                 </div>
//                 <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded-full">
//                   <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="hover:shadow-lg transition-shadow duration-300">
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-muted-foreground mb-1">Average Score</p>
//                   <div className="flex items-center gap-2">
//                     <p className={`text-3xl font-bold ${getScoreColor(stats.avgScore)}`}>
//                       {stats.avgScore}%
//                     </p>
//                     {getScoreIcon(stats.avgScore)}
//                   </div>
//                 </div>
//                 <div className="bg-emerald-50 dark:bg-emerald-950 p-3 rounded-full">
//                   <Target className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="hover:shadow-lg transition-shadow duration-300">
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-muted-foreground mb-1">Best Score</p>
//                   <div className="flex items-center gap-2">
//                     <p className={`text-3xl font-bold ${getScoreColor(stats.bestScore)}`}>
//                       {stats.bestScore}%
//                     </p>
//                     {getScoreIcon(stats.bestScore)}
//                   </div>
//                 </div>
//                 <div className="bg-yellow-50 dark:bg-yellow-950 p-3 rounded-full">
//                   <Trophy className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="hover:shadow-lg transition-shadow duration-300">
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-muted-foreground mb-1">Time Spent</p>
//                   <p className="text-3xl font-bold text-foreground">0.{formatTime(stats.totalTimeSpent)}</p>
//                 </div>
//                 <div className="bg-purple-50 dark:bg-purple-950 p-3 rounded-full">
//                   <Clock className="h-6 w-6 text-purple-600 dark:text-purple-400" />
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Progress Chart */}
//         {attempts.length > 0 && (
//           <Card className="mb-8 hover:shadow-lg transition-shadow duration-300">
//             <CardHeader className="pb-3">
//               <CardTitle className="flex items-center gap-2 text-xl">
//                 <TrendingUp className="h-6 w-6 text-primary" />
//                 Performance Trend Analysis
//               </CardTitle>
//               <p className="text-sm text-muted-foreground">Your score progression over time</p>
//             </CardHeader>
//             <CardContent>
//               <div className="h-96">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={getChartData()} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
//                     <CartesianGrid strokeDasharray="3 3" className="stroke-muted/50" />
//                     <XAxis
//                       dataKey="date"
//                       className="text-muted-foreground text-sm"
//                       tick={{ fontSize: 12 }}
//                     />
//                     <YAxis
//                       domain={[0, 100]}
//                       className="text-muted-foreground text-sm"
//                       tick={{ fontSize: 12 }}
//                       label={{ value: 'Score (%)', angle: -90, position: 'insideLeft' }}
//                     />
//                     <Tooltip
//                       contentStyle={{
//                         backgroundColor: 'hsl(var(--card))',
//                         border: '1px solid hsl(var(--border))',
//                         borderRadius: '12px',
//                         boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
//                         padding: '12px'
//                       }}
//                       formatter={(value: any, name: string) => [
//                         `${value}%`,
//                         'Score Percentage'
//                       ]}
//                       labelFormatter={(label: string, payload: any) => {
//                         if (payload && payload[0]) {
//                           const data = payload[0].payload;
//                           return `${data.topic} • ${data.difficulty} • ${data.date}`;
//                         }
//                         return label;
//                       }}
//                     />
//                     <Line
//                       type="monotone"
//                       dataKey="score"
//                       stroke="hsl(var(--primary))"
//                       strokeWidth={3}
//                       dot={{
//                         fill: 'hsl(var(--primary))',
//                         strokeWidth: 2,
//                         r: 6,
//                         stroke: 'hsl(var(--background))'
//                       }}
//                       activeDot={{
//                         r: 8,
//                         stroke: 'hsl(var(--primary))',
//                         strokeWidth: 2,
//                         fill: 'hsl(var(--background))'
//                       }}
//                     />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         )}

//         {/* Recent Tests */}
//         <Card className="hover:shadow-lg transition-shadow duration-300">
//           <CardHeader className="pb-3">
//             <CardTitle className="flex items-center gap-2 text-xl">
//               <Calendar className="h-6 w-6 text-primary" />
//               Recent Test Attempts
//             </CardTitle>
//             <p className="text-sm text-muted-foreground">Your latest test performances and detailed breakdown</p>
//           </CardHeader>
//           <CardContent>
//             {attempts.length === 0 ? (
//               <div className="text-center py-12">
//                 <div className="bg-muted/50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
//                   <BookOpen className="h-8 w-8 text-muted-foreground" />
//                 </div>
//                 <h3 className="font-semibold text-lg mb-2">No test attempts yet</h3>
//                 <p className="text-muted-foreground">Start taking tests to see your progress and detailed analytics!</p>
//               </div>
//             ) : (
//               <div className="space-y-3">
//                 {attempts.slice(0, 10).map((attempt) => {
//                   const scorePercentage = Math.round((attempt.score / attempt.total_questions) * 100);
//                   const isExpanded = expandedAttempts.has(attempt.id);
//                   return (
//                     <div key={attempt.id} className="group p-5 border rounded-xl hover:shadow-md transition-all duration-200 hover:border-primary/20">
//                       <div className="flex items-center justify-between">
//                         <div className="flex-1">
//                           <div className="flex items-center gap-3 mb-3">
//                             <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
//                               {attempt.topics?.name || 'Unknown Topic'}
//                             </h3>
//                             <Badge variant="outline" className={getDifficultyColor(attempt.difficulty)}>
//                               {attempt.difficulty}
//                             </Badge>
//                           </div>
//                           <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
//                             <div className="flex items-center gap-2 text-muted-foreground">
//                               <Calendar className="h-4 w-4" />
//                               <span className="font-medium">
//                                 {format(new Date(attempt.created_at), 'MMM dd, yyyy')}
//                               </span>
//                             </div>
//                             <div className="flex items-center gap-2 text-muted-foreground">
//                               <Clock className="h-4 w-4" />
//                               <span className="font-medium">
//                                0.{formatTime(attempt.time_taken_seconds)}
//                               </span>
//                             </div>
//                              <div className="mt-4 flex justify-center">
//                         <button 
//                           onClick={() => toggleAttemptExpansion(attempt.id)}
//                           className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
//                         >
//                           {isExpanded ? (
//                             <>
//                               <span style={{display:'inline-flex',alignItems:'center'}}><svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg></span>
//                               Hide question details
//                             </>
//                           ) : (
//                             <>
//                               <span style={{display:'inline-flex',alignItems:'center'}}><svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg></span>
//                               Show question details
//                             </>
//                           )}
//                         </button>
//                       </div>
//                           </div>
//                         </div>
//                         <div className="text-right ml-6">
//                           <div className="flex items-center gap-2 mb-2">
//                             {getScoreIcon(scorePercentage)}
//                             <p className={`text-3xl font-bold ${getScoreColor(scorePercentage)}`}>
//                               {scorePercentage}%
//                             </p>
//                           </div>
//                           <ProgressBar 
//                             value={scorePercentage} 
//                             className="w-24 h-2" 
//                           />
//                         </div>
//                       </div>
//                       {/* Expand/Collapse button */}
                    
//                       {/* Question details */}
//                       {isExpanded && (
//                         <div className="mt-4 pt-4 border-t">
//                           <h4 className="font-semibold mb-3">Test Performance Breakdown:</h4>
//                           {questionDetails[attempt.id] ? (
//                             (() => {
//                               const details = questionDetails[attempt.id];
//                               console.log("details question",details)
//                               if (!details?.length) return null;

//                               const total = details.length;
//                               const stats = details.reduce((acc, question) => {
//                                 if (question.user_answer && question.user_answer.trim() !== '') {
//                                   acc.attempted++;
//                                   if (question.is_correct) {
//                                     acc.correct++;
//                                   } else {
//                                     acc.incorrect++;
//                                   }
//                                 }
//                                 return acc;
//                               }, {
//                                 attempted: 0,
//                                 correct: 0,
//                                 incorrect: 0
//                               });
//                               console.log("stats of question",stats)
                              
//                               const attempted = stats.attempted;
//                               const correct = stats.correct;
//                               const incorrect = stats.incorrect;
//                               const notAttempted = total - attempted;
                              
//                               console.log('Final stats:', {
//                                 total,
//                                 attempted,
//                                 notAttempted,
//                                 correct,
//                                 incorrect
//                               });
                              
//                               console.log('Final stats:', {
//                                 total,
//                                 attempted,
//                                 notAttempted,
//                                 correct,
//                                 incorrect
//                               });
//                               return (
//                                 <>
//                                   <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
//                                     <div className="p-4 border rounded-lg bg-muted/30">
//                                       <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Total Questions</div>
//                                       <div className="text-2xl font-bold">{total}</div>
//                                     </div>
                                    
//                                     <div className="p-4 border rounded-lg bg-emerald-50 dark:bg-emerald-900/30">
//                                       <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-1">Attempted</div>
//                                       <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
//                                         {attempted} <span className="text-sm font-normal">out of {total}</span>
//                                       </div>
//                                     </div>
                                    
//                                     <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-900/30">
//                                       <div className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-1">Correct Answers</div>
//                                       <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
//                                         {correct} <span className="text-sm font-normal">out of {attempted}</span>
//                                       </div>
//                                     </div>
                                    
//                                     <div className="p-4 border rounded-lg bg-red-50 dark:bg-red-900/30">
//                                       <div className="text-sm font-medium text-red-600 dark:text-red-400 mb-1">Incorrect Answers</div>
//                                       <div className="text-2xl font-bold text-red-600 dark:text-red-400">
//                                         {incorrect} <span className="text-sm font-normal">out of {attempted}</span>
//                                       </div>
//                                     </div>
                                    
//                                     <div className="p-4 border rounded-lg bg-slate-50 dark:bg-slate-900">
//                                       <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Not Attempted</div>
//                                       <div className="text-2xl font-bold text-gray-600 dark:text-gray-300">
//                                         {notAttempted} <span className="text-sm font-normal">out of {total}</span>
//                                       </div>
//                                     </div>
//                                   </div>
//                                   <h4 className="font-semibold mb-3">Question Details:</h4>
//                                   <div className="space-y-4">
//                                     {details.map((question, index) => {
//                                       // Get options array
//                                       const options = Array.isArray(question.options) ? question.options : [];
//                                       // Find user answer label (A/B/C/D) if possible
//                                       let userAnswerLabel = '';
//                                       let userAnswerText = '';
//                                       const isAttempted = question.user_answer !== null && question.user_answer !== undefined && question.user_answer !== '';
//                                       if (isAttempted && options.length > 0) {
//                                         // If user_answer is a letter (A/B/C/D)
//                                         const ua = String(question.user_answer);
//                                         const idx = /^[A-D]$/.test(ua) ? ua.charCodeAt(0) - 65 : options.indexOf(question.user_answer);
//                                         if (idx >= 0 && idx < options.length) {
//                                           userAnswerLabel = String.fromCharCode(65 + idx);
//                                           userAnswerText = options[idx];
//                                         } else {
//                                           userAnswerText = question.user_answer;
//                                         }
//                                       }
//                                       // Find correct answer label (A/B/C/D) if possible
//                                       let correctAnswerLabel = '';
//                                       let correctAnswerText = '';
//                                       if (question.correct_answer && options.length > 0) {
//                                         // If correct_answer is a letter (A/B/C/D)
//                                         const ca = String(question.correct_answer);
//                                         const idx = /^[A-D]$/.test(ca) ? ca.charCodeAt(0) - 65 : options.indexOf(question.correct_answer);
//                                         if (idx >= 0 && idx < options.length) {
//                                           correctAnswerLabel = String.fromCharCode(65 + idx);
//                                           correctAnswerText = options[idx];
//                                         } else {
//                                           correctAnswerText = question.correct_answer;
//                                         }
//                                       }
//                                       return (
//                                         <div key={question.id} className={`p-3 rounded-lg border ${!isAttempted ? 'bg-slate-50 border-slate-200 dark:bg-slate-900/30 dark:border-slate-800' : question.is_correct ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800' : 'bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-800'}`}>
//                                           <div className="flex items-start gap-2 mb-2">
//                                             <span className="font-medium">Q{index + 1}:</span>
//                                             <div className="flex-grow">
//                                               <div className="flex items-start justify-between gap-2">
//                                                 <p className="font-medium">{question.question}</p>
//                                                 <Badge variant="outline" className={`${!isAttempted ? 'bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-300' : question.is_correct ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300' : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'}`}>
//                                                   {!isAttempted ? 'Not Attempted' : question.is_correct ? 'Correct' : 'Incorrect'}
//                                                 </Badge>
//                                               </div>
//                                             </div>
//                                           </div>
//                                           <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
//                                             <div>
//                                               <p className="text-sm font-medium text-muted-foreground">Options:</p>
//                                               <ul className="mt-1 space-y-1">
//                                                 {options.map((option, i) => (
//                                                   <li key={i} className="text-sm">
//                                                     {String.fromCharCode(65 + i)}. {option}
//                                                   </li>
//                                                 ))}
//                                               </ul>
//                                             </div>
//                                             <div className="space-y-2">
//                                               <div>
//                                                 <p className="text-sm font-medium text-muted-foreground">Your Answer:</p>
//                                                 <p className={`text-sm font-medium ${question.is_correct ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
//                                                   {userAnswerLabel ? `${userAnswerLabel}. ` : ''}{userAnswerText || <span className="italic text-muted-foreground">Not answered</span>}
//                                                 </p>
//                                               </div>
//                                               <div>
//                                                 <p className="text-sm font-medium text-muted-foreground">Correct Answer:</p>
//                                                 <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
//                                                   {correctAnswerLabel ? `${correctAnswerLabel}. ` : ''}{correctAnswerText}
//                                                 </p>
//                                               </div>
//                                             </div>
//                                           </div>
//                                         </div>
//                                       );
//                                     })}
//                                   </div>
//                                 </>
//                               );
//                             })()
//                           ) : (
//                             <div className="flex justify-center py-4">
//                               <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
//                             </div>
//                           )}
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default Progress;



import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress as ProgressBar } from '@/components/ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { TrendingUp, Calendar, Target, Clock, BookOpen, Trophy, Award } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

interface TestAttempt {
  id: string;
  topic_id: string;
  difficulty: string;
  score: number;
  total_questions: number;
  time_taken_seconds: number;
  created_at: string;
  topics?: {
    name: string;
  } | null;
}

interface QuestionDetail {
  id: string;
  question: string;
  options: string[];
  correct_answer: string;
  user_answer: string | null;
  is_correct: boolean;
  explanation?: string;
}

const Progress = () => {
  const { user } = useAuth();
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalTests: 0,
    avgScore: 0,
    bestScore: 0,
    totalTimeSpent: 0,
  });
  const [expandedAttempts, setExpandedAttempts] = useState<Set<string>>(new Set());
  const [questionDetails, setQuestionDetails] = useState<Record<string, QuestionDetail[]>>({});

  const fetchQuestionDetails = async (attemptId: string) => {
    try {
      const { data: attemptData, error } = await supabase
        .from('test_attempts')
        .select(`
          id,
          questions_data,
          answers_data
        `)
        .eq('id', attemptId)
        .single();

      if (error) throw error;

      let questions: any[] = [];
      let answers: any[] = [];

      try {
        if (typeof attemptData.questions_data === 'string') {
          questions = JSON.parse(attemptData.questions_data);
        } else if (Array.isArray(attemptData.questions_data)) {
          questions = attemptData.questions_data;
        }

        if (typeof attemptData.answers_data === 'string') {
          answers = JSON.parse(attemptData.answers_data);
        } else if (Array.isArray(attemptData.answers_data)) {
          answers = attemptData.answers_data;
        }
      } catch (e) {
        console.error('Error parsing data:', e);
        return;
      }

      const answerMap = new Map<string, string | null>();
      const normalizeAnswerValue = (val: any) => {
        if (val == null) return null;
        if (typeof val === 'string') return val;
        if (typeof val === 'object') {
          return val.selected_option ?? val.selectedOption ?? val.user_answer ?? val.userAnswer ?? val.answer ?? val.value ?? null;
        }
        return String(val);
      };

      if (Array.isArray(answers)) {
        answers.forEach((ans: any) => {
          if (!ans) return;
          const qid = ans.question_id ?? ans.id ?? ans.questionId ?? ans.question_id;
          const raw = normalizeAnswerValue(ans.selected_option ?? ans.user_answer ?? ans.answer ?? ans.value ?? ans);
          if (qid) answerMap.set(qid, raw ?? null);
        });
      } else if (answers && typeof answers === 'object') {
        Object.entries(answers).forEach(([qid, val]) => {
          const raw = normalizeAnswerValue(val);
          answerMap.set(qid, raw ?? null);
        });
      }

      const processedDetails: QuestionDetail[] = questions.map((q: any) => {
        const user_answer_raw = answerMap.get(q.id) ?? answerMap.get(q.question_id) ?? answerMap.get(String(q.id)) ?? null;
        let resolvedUserAnswer: string | null = null;
        if (user_answer_raw != null) {
          const ua = String(user_answer_raw).trim();
          if (/^[A-D]$/i.test(ua)) {
            const mapping: Record<string, string> = {
              A: q.option_a ?? q.options?.A ?? '',
              B: q.option_b ?? q.options?.B ?? '',
              C: q.option_c ?? q.options?.C ?? '',
              D: q.option_d ?? q.options?.D ?? '',
            };
            resolvedUserAnswer = mapping[ua.toUpperCase()] || ua;
          } else {
            resolvedUserAnswer = ua;
          }
        }

        let correct_answer_text = (q.correct_answer ?? '').toString().trim();
        if (/^[A-D]$/i.test(correct_answer_text)) {
          const mapping: Record<string, string> = {
            A: q.option_a ?? q.options?.A ?? '',
            B: q.option_b ?? q.options?.B ?? '',
            C: q.option_c ?? q.options?.C ?? '',
            D: q.option_d ?? q.options?.D ?? '',
          };
          correct_answer_text = mapping[correct_answer_text.toUpperCase()] || correct_answer_text;
        }

        const answer_trimmed = resolvedUserAnswer?.trim() ?? '';
        const correct_trimmed = correct_answer_text?.trim() ?? '';
        const is_correct = answer_trimmed !== '' && answer_trimmed.toLowerCase() === correct_trimmed.toLowerCase();

        const optionsArray: string[] = [
          q.option_a ?? q.options?.A ?? null,
          q.option_b ?? q.options?.B ?? null,
          q.option_c ?? q.options?.C ?? null,
          q.option_d ?? q.options?.D ?? null,
        ].filter(Boolean) as string[];

        const finalOptions = Array.isArray(q.options) && q.options.length ? q.options : optionsArray;

        return {
          id: q.id,
          question: q.question_text || q.question || '',
          options: finalOptions,
          correct_answer: correct_answer_text,
          user_answer: resolvedUserAnswer,
          is_correct: is_correct,
          explanation: q.explanation || '',
        };
      });

      setQuestionDetails(prev => ({
        ...prev,
        [attemptId]: processedDetails,
      }));
    } catch (error) {
      console.error('Error fetching question details:', error);
      setQuestionDetails(prev => ({
        ...prev,
        [attemptId]: [],
      }));
    }
  };

  const toggleAttemptExpansion = async (attemptId: string) => {
    const newExpanded = new Set(expandedAttempts);
    if (newExpanded.has(attemptId)) {
      newExpanded.delete(attemptId);
    } else {
      newExpanded.add(attemptId);
      await fetchQuestionDetails(attemptId);
    }
    setExpandedAttempts(newExpanded);
  };

  useEffect(() => {
    if (user) {
      fetchTestAttempts();
    }
  }, [user]);

  const fetchTestAttempts = async () => {
    try {
      const { data, error } = await supabase
        .from('test_attempts')
        .select(`
          id,
          topic_id,
          difficulty,
          score,
          total_questions,
          time_taken_seconds,
          created_at,
          questions_data,
          answers_data
        `)
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      const topicIds = [...new Set(data?.map(attempt => attempt.topic_id) || [])];
      const { data: topicsData } = await supabase
        .from('topics')
        .select('id, name')
        .in('id', topicIds);

      const attemptsWithTopics = data?.map(attempt => ({
        ...attempt,
        topics: topicsData?.find(topic => topic.id === attempt.topic_id) || null,
      })) || [];

      if (error) throw error;

      setAttempts(attemptsWithTopics);
      calculateStats(attemptsWithTopics);
    } catch (error) {
      console.error('Error fetching test attempts:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (attempts: TestAttempt[]) => {
    if (attempts.length === 0) {
      setStats({ totalTests: 0, avgScore: 0, bestScore: 0, totalTimeSpent: 0 });
      return;
    }

    const totalScore = attempts.reduce((sum, attempt) => {
      const percentage = (attempt.score / attempt.total_questions) * 100;
      return sum + percentage;
    }, 0);

    const avgScore = totalScore / attempts.length;
    const bestScore = Math.max(...attempts.map(attempt =>
      (attempt.score / attempt.total_questions) * 100
    ));
    const totalTimeSpent = attempts.reduce((sum, attempt) => sum + attempt.time_taken_seconds, 0);

    setStats({
      totalTests: attempts.length,
      avgScore: Math.round(avgScore),
      bestScore: Math.round(bestScore),
      totalTimeSpent,
    });
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const getChartData = () => {
    return attempts
      .slice()
      .reverse()
      .map((attempt, index) => ({
        test: index + 1,
        score: Math.round((attempt.score / attempt.total_questions) * 100),
        date: format(new Date(attempt.created_at), 'MMM dd'),
        topic: attempt.topics?.name || 'Unknown',
        difficulty: attempt.difficulty,
      }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'basic': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'intermediate': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'advanced': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 90) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (score >= 80) return <Award className="h-5 w-5 text-emerald-500" />;
    if (score >= 60) return <Target className="h-5 w-5 text-amber-500" />;
    return <Target className="h-5 w-5 text-red-500" />;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 text-sm">Loading progress...</p>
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
              Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">Progress Dashboard</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Track your test performance, analyze trends, and unlock your academic potential with detailed insights.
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          {[
            {
              title: 'Total Tests',
              value: stats.totalTests,
              icon: BookOpen,
              gradient: 'from-blue-600 to-cyan-600',
              light: 'bg-blue-50',
            },
            {
              title: 'Average Score',
              value: `${stats.avgScore}%`,
              icon: Target,
              gradient: 'from-emerald-600 to-teal-600',
              light: 'bg-emerald-50',
              color: getScoreColor(stats.avgScore),
              iconExtra: getScoreIcon(stats.avgScore),
            },
            {
              title: 'Best Score',
              value: `${stats.bestScore}%`,
              icon: Trophy,
              gradient: 'from-yellow-500 to-amber-500',
              light: 'bg-yellow-50',
              color: getScoreColor(stats.bestScore),
              iconExtra: getScoreIcon(stats.bestScore),
            },
            {
              title: 'Time Spent',
              value: formatTime(stats.totalTimeSpent),
              icon: Clock,
              gradient: 'from-purple-600 to-pink-600',
              light: 'bg-purple-50',
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="border-0 bg-white shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
                <CardContent className="p-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                    <div className="flex items-center gap-2">
                      <p className={`text-2xl font-bold ${stat.color || 'text-gray-900'}`}>
                        {stat.value}
                      </p>
                      {stat.iconExtra}
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.light}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color || 'text-gray-700'}`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Progress Chart */}
        {attempts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <Card className="border-0 bg-white shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Performance Trend
                </CardTitle>
                <p className="text-sm text-gray-500">Track your score progression over time</p>
              </CardHeader>
              <CardContent>
                <div className="h-80 md:h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={getChartData()} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                      <XAxis
                        dataKey="date"
                        className="text-gray-500"
                        tick={{ fontSize: 12, fill: '#6b7280' }}
                      />
                      <YAxis
                        domain={[0, 100]}
                        className="text-gray-500"
                        tick={{ fontSize: 12, fill: '#6b7280' }}
                        label={{ value: 'Score (%)', angle: -90, position: 'insideLeft', fill: '#6b7280', fontSize: 12 }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                          padding: '10px',
                        }}
                        formatter={(value: any) => [`${value}%`, 'Score']}
                        labelFormatter={(label: string, payload: any) => {
                          if (payload && payload[0]) {
                            const data = payload[0].payload;
                            return `${data.topic} • ${data.difficulty} • ${data.date}`;
                          }
                          return label;
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#2563eb"
                        strokeWidth={3}
                        dot={{ fill: '#2563eb', strokeWidth: 2, r: 6, stroke: '#fff' }}
                        activeDot={{ r: 8, stroke: '#2563eb', strokeWidth: 2, fill: '#fff' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Recent Tests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-0 bg-white shadow-sm rounded-xl">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Calendar className="h-5 w-5 text-blue-600" />
                Recent Test Attempts
              </CardTitle>
              <p className="text-sm text-gray-500">Review your latest tests and detailed performance breakdowns</p>
            </CardHeader>
            <CardContent>
              {attempts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="h-8 w-8 text-gray-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">No Test Attempts Yet</h3>
                  <p className="text-gray-500">Start taking tests to track your progress and view detailed analytics!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {attempts.slice(0, 10).map((attempt) => {
                    const scorePercentage = Math.round((attempt.score / attempt.total_questions) * 100);
                    const isExpanded = expandedAttempts.has(attempt.id);
                    return (
                      <motion.div
                        key={attempt.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="p-4 border rounded-lg hover:shadow-md transition-all duration-200 hover:border-blue-200 bg-white"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg text-gray-900 hover:text-blue-600 transition-colors">
                                {attempt.topics?.name || 'Unknown Topic'}
                              </h3>
                              <Badge variant="outline" className={getDifficultyColor(attempt.difficulty)}>
                                {attempt.difficulty}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div className="flex items-center gap-2 text-gray-500">
                                <Calendar className="h-4 w-4" />
                                <span>{format(new Date(attempt.created_at), 'MMM dd, yyyy')}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-500">
                                <Clock className="h-4 w-4" />
                                <span>{formatTime(attempt.time_taken_seconds)}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 sm:text-right">
                            <div className="flex items-center gap-2">
                              {getScoreIcon(scorePercentage)}
                              <p className={`text-xl font-semibold ${getScoreColor(scorePercentage)}`}>
                                {scorePercentage}%
                              </p>
                            </div>
                            <ProgressBar 
                              value={scorePercentage} 
                              className="w-20 h-2" 
                            />
                          </div>
                        </div>
                        <div className="mt-3 flex justify-center">
                          <motion.button 
                            onClick={() => toggleAttemptExpansion(attempt.id)}
                            className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition-colors"
                            whileHover={{ scale: 1.05 }}
                          >
                            {isExpanded ? (
                              <>
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                                Hide Details
                              </>
                            ) : (
                              <>
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                                </svg>
                                Show Details
                              </>
                            )}
                          </motion.button>
                        </div>
                        {isExpanded && (
                          <div className="mt-4 pt-4 border-t border-gray-100">
                            <h4 className="font-semibold text-gray-900 mb-3">Performance Breakdown</h4>
                            {questionDetails[attempt.id] ? (
                              (() => {
                                const details = questionDetails[attempt.id];
                                if (!details?.length) return <p className="text-gray-500 text-sm text-center">No details available</p>;

                                const total = details.length;
                                const stats = details.reduce((acc, question) => {
                                  if (question.user_answer && question.user_answer.trim() !== '') {
                                    acc.attempted++;
                                    if (question.is_correct) acc.correct++;
                                    else acc.incorrect++;
                                  }
                                  return acc;
                                }, { attempted: 0, correct: 0, incorrect: 0 });

                                const attempted = stats.attempted;
                                const correct = stats.correct;
                                const incorrect = stats.incorrect;
                                const notAttempted = total - attempted;

                                return (
                                  <>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
                                      {[
                                        { label: 'Total Questions', value: total, color: 'bg-gray-50 text-gray-700' },
                                        { label: 'Attempted', value: `${attempted}/${total}`, color: 'bg-emerald-50 text-emerald-700' },
                                        { label: 'Correct', value: `${correct}/${attempted}`, color: 'bg-blue-50 text-blue-700' },
                                        { label: 'Incorrect', value: `${incorrect}/${attempted}`, color: 'bg-red-50 text-red-700' },
                                        { label: 'Not Attempted', value: `${notAttempted}/${total}`, color: 'bg-gray-50 text-gray-700' },
                                      ].map((stat, index) => (
                                        <motion.div
                                          key={stat.label}
                                          initial={{ opacity: 0, y: 10 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          transition={{ delay: index * 0.1, duration: 0.3 }}
                                          className={`p-3 rounded-lg border ${stat.color}`}
                                        >
                                          <p className="text-xs font-medium mb-1">{stat.label}</p>
                                          <p className="text-lg font-semibold">{stat.value}</p>
                                        </motion.div>
                                      ))}
                                    </div>
                                    <h4 className="font-semibold text-gray-900 mb-3">Question Details</h4>
                                    <div className="space-y-3">
                                      {details.map((question, index) => {
                                        const options = Array.isArray(question.options) ? question.options : [];
                                        let userAnswerLabel = '';
                                        let userAnswerText = '';
                                        const isAttempted = question.user_answer !== null && question.user_answer !== undefined && question.user_answer !== '';
                                        if (isAttempted && options.length > 0) {
                                          const ua = String(question.user_answer);
                                          const idx = /^[A-D]$/.test(ua) ? ua.charCodeAt(0) - 65 : options.indexOf(question.user_answer);
                                          if (idx >= 0 && idx < options.length) {
                                            userAnswerLabel = String.fromCharCode(65 + idx);
                                            userAnswerText = options[idx];
                                          } else {
                                            userAnswerText = question.user_answer;
                                          }
                                        }
                                        let correctAnswerLabel = '';
                                        let correctAnswerText = '';
                                        if (question.correct_answer && options.length > 0) {
                                          const ca = String(question.correct_answer);
                                          const idx = /^[A-D]$/.test(ca) ? ca.charCodeAt(0) - 65 : options.indexOf(question.correct_answer);
                                          if (idx >= 0 && idx < options.length) {
                                            correctAnswerLabel = String.fromCharCode(65 + idx);
                                            correctAnswerText = options[idx];
                                          } else {
                                            correctAnswerText = question.correct_answer;
                                          }
                                        }
                                        return (
                                          <motion.div
                                            key={question.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className={`p-4 rounded-lg border ${!isAttempted ? 'bg-gray-50 border-gray-200' : question.is_correct ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}
                                          >
                                            <div className="flex items-start gap-2 mb-2">
                                              <span className="font-medium text-gray-900">Q{index + 1}:</span>
                                              <div className="flex-grow">
                                                <div className="flex items-start justify-between gap-2">
                                                  <p className="text-sm font-medium text-gray-900">{question.question}</p>
                                                  <Badge className={`${!isAttempted ? 'bg-gray-100 text-gray-700' : question.is_correct ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                                    {!isAttempted ? 'Not Attempted' : question.is_correct ? 'Correct' : 'Incorrect'}
                                                  </Badge>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                                              <div>
                                                <p className="text-xs font-medium text-gray-500 mb-1">Options:</p>
                                                <ul className="text-sm space-y-1">
                                                  {options.map((option, i) => (
                                                    <li key={i}>{String.fromCharCode(65 + i)}. {option}</li>
                                                  ))}
                                                </ul>
                                              </div>
                                              <div className="space-y-2">
                                                <div>
                                                  <p className="text-xs font-medium text-gray-500 mb-1">Your Answer:</p>
                                                  <p className={`text-sm font-medium ${isAttempted ? question.is_correct ? 'text-emerald-600' : 'text-red-600' : 'text-gray-500 italic'}`}>
                                                    {userAnswerLabel ? `${userAnswerLabel}. ` : ''}{userAnswerText || 'Not answered'}
                                                  </p>
                                                </div>
                                                <div>
                                                  <p className="text-xs font-medium text-gray-500 mb-1">Correct Answer:</p>
                                                  <p className="text-sm font-medium text-emerald-600">
                                                    {correctAnswerLabel ? `${correctAnswerLabel}. ` : ''}{correctAnswerText}
                                                  </p>
                                                </div>
                                                {question.explanation && (
                                                  <div>
                                                    <p className="text-xs font-medium text-gray-500 mb-1">Explanation:</p>
                                                    <p className="text-sm text-gray-600">{question.explanation}</p>
                                                  </div>
                                                )}
                                              </div>
                                            </div>
                                          </motion.div>
                                        );
                                      })}
                                    </div>
                                  </>
                                );
                              })()
                            ) : (
                              <div className="flex justify-center py-4">
                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                              </div>
                            )}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default Progress;


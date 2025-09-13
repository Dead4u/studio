"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockQuizQuestions } from '@/lib/mock-data';
import { PieChart, Zap, BookOpen, BarChart, GraduationCap, Briefcase } from 'lucide-react';
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell, Tooltip } from 'recharts';

type Scores = {
  Science: number;
  Arts: number;
  Commerce: number;
};

const COLORS = {
  Science: 'hsl(var(--primary))',
  Arts: 'hsl(var(--accent))',
  Commerce: 'hsl(var(--secondary-foreground))',
};

export default function QuizFlow() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Scores>({ Science: 0, Arts: 0, Commerce: 0 });
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (stream: keyof Scores) => {
    setScores((prev) => ({ ...prev, [stream]: prev[stream] + 1 }));
    if (currentQuestionIndex < mockQuizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScores({ Science: 0, Arts: 0, Commerce: 0 });
    setIsFinished(false);
  };

  if (isFinished) {
    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    const result = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topStream = result[0][0] as keyof Scores;
    const chartData = result.map(([name, value]) => ({ name, value, fill: COLORS[name as keyof Scores] }));
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <Card>
          <CardContent className="p-6 text-center">
            <h2 className="text-2xl font-bold font-headline">Quiz Results</h2>
            <p className="text-muted-foreground mt-2">Your top recommendation is:</p>
            <p className="text-5xl font-bold my-4" style={{color: COLORS[topStream]}}>{topStream}</p>
            
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                        <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                            {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                        </Pie>
                        <Tooltip />
                    </RechartsPieChart>
                </ResponsiveContainer>
            </div>
            
            <h3 className="font-headline text-xl mt-8 mb-4">Your Career Roadmap</h3>
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4 text-left">
                <div className="flex items-center p-4 bg-muted rounded-lg">
                    <GraduationCap className="w-8 h-8 text-primary mr-4"/>
                    <div>
                        <h4 className="font-bold">Stream: {topStream}</h4>
                        <p className="text-sm text-muted-foreground">Focus on core subjects</p>
                    </div>
                </div>
                <div className="text-primary animate-pulse">&rarr;</div>
                 <div className="flex items-center p-4 bg-muted rounded-lg">
                    <BookOpen className="w-8 h-8 text-primary mr-4"/>
                    <div>
                        <h4 className="font-bold">Course: B.Sc/B.A/B.Com</h4>
                        <p className="text-sm text-muted-foreground">Pursue a relevant degree</p>
                    </div>
                </div>
                <div className="text-primary animate-pulse">&rarr;</div>
                 <div className="flex items-center p-4 bg-muted rounded-lg">
                    <Briefcase className="w-8 h-8 text-primary mr-4"/>
                    <div>
                        <h4 className="font-bold">Career Path</h4>
                        <p className="text-sm text-muted-foreground">Explore job opportunities</p>
                    </div>
                </div>
            </div>

          </CardContent>
          <CardFooter className="justify-center">
            <Button onClick={resetQuiz}>Take Quiz Again</Button>
          </CardFooter>
        </Card>
      </motion.div>
    );
  }

  const currentQuestion = mockQuizQuestions[currentQuestionIndex];

  return (
    <div className="max-w-2xl mx-auto">
       <AnimatePresence mode="wait">
        <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
        >
            <Card className="text-center">
                <CardContent className="p-8">
                    <p className="text-sm text-primary font-semibold mb-2">Question {currentQuestionIndex + 1} of {mockQuizQuestions.length}</p>
                    <h2 className="text-2xl font-bold font-headline">{currentQuestion.question}</h2>
                    <div className="grid grid-cols-1 gap-4 mt-8">
                        {currentQuestion.options.map((option) => (
                        <Button
                            key={option.text}
                            variant="outline"
                            className="h-auto py-4 text-base"
                            onClick={() => handleAnswer(option.stream)}
                        >
                            {option.text}
                        </Button>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </motion.div>
       </AnimatePresence>
    </div>
  );
}

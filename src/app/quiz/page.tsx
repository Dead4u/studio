import QuizFlow from '@/components/quiz/quiz-flow';

export default function QuizPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
          Discover Your Perfect Stream
        </h1>
        <p className="text-muted-foreground text-lg mt-2">
          Answer a few questions to find out which path suits you best.
        </p>
      </div>
      <QuizFlow />
    </div>
  );
}

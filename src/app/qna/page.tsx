import QnaGenerator from "@/components/qna/qna-generator";

export default function QnaPage() {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="text-center mb-8 max-w-3xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                    Q&A Generator
                </h1>
                <p className="text-muted-foreground text-lg mt-2">
                    Enter any topic and our AI will generate a question and answer for you to study.
                </p>
            </div>
            <QnaGenerator />
        </div>
    )
}

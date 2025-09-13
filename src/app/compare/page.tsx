import ComparisonTool from "@/components/compare/comparison-tool";

export default function ComparePage() {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                    Degree vs. Skill Pathway
                </h1>
                <p className="text-muted-foreground text-lg mt-2">
                    Compare the long-term benefits of a traditional degree versus short-term skills.
                </p>
            </div>
            <ComparisonTool />
        </div>
    )
}
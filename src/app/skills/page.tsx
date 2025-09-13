import SkillSuggestionForm from "@/components/skills/skill-suggestion-form";

export default function SkillsPage() {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="text-center mb-8 max-w-3xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                    Skill Suggestion Engine
                </h1>
                <p className="text-muted-foreground text-lg mt-2">
                    Not considering graduation? Discover valuable government skill courses, certifications, and apprenticeships tailored to your interests.
                </p>
            </div>
            <SkillSuggestionForm />
        </div>
    )
}
import { useState } from 'react';

export default function FeedbackForm({ submissionId, onComplete }) {
    const [metrics, setMetrics] = useState({
        specificity: 0, // "Generic" to "Uncannily Personal"
        accuracy: 0,    // "Wrong" to "Spot On"
        relevance: 0    // "Abstract" to "Actionable"
    });
    const [feedback, setFeedback] = useState({
        skepticism: '', // "Where did we fail?"
        insight: ''     // "What thought triggered?"
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Helper for metric descriptions
    const getMetricLabel = (type, value) => {
        if (value === 0) return "Select a rating";

        const labels = {
            specificity: ["Generic Horoscope", "Somewhat Vague", "Applied to Me", "Specific", "Uncannily Personal"],
            accuracy: ["Completely Wrong", "Mostly Missed", "Start Mixed", "Mostly Right", "Spot On"],
            relevance: ["Abstract / Useless", "Theoretical", "Interesting", "Relevant", "Deeply Actionable"]
        };
        return labels[type][value - 1];
    };

    const handleMetric = (type, val) => {
        setMetrics(prev => ({ ...prev, [type]: val }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await fetch('http://localhost:4002/api/feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    submission_id: submissionId,
                    metrics,
                    text_feedback: feedback,
                    timestamp: new Date().toISOString()
                }),
            });

            setSubmitted(true);
            if (onComplete) onComplete();
        } catch (error) {
            console.error('Feedback failed:', error);
        } finally {
            setSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className="bg-black/5 p-6 sm:p-8 md:p-12 text-center animate-in rounded-none border border-black/10">
                <h3 className="text-2xl sm:text-3xl font-light mb-4" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    Data Point Received.
                </h3>
                <p className="text-black/60 font-light text-base sm:text-lg">
                    Your calibration data helps refine the next generation of Gemini 3 Pro analysis.
                </p>
            </div>
        );
    }

    return (
        <section className="bg-white border-t border-black/10 pt-16 sm:pt-24 pb-12 sm:pb-16">
            <div className="max-w-3xl mx-auto px-6 sm:px-8">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6" style={{ fontFamily: "'Instrument Serif', serif" }}>
                        Calibrate the Model
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl text-black/60 font-light leading-relaxed max-w-2xl mx-auto">
                        This study relies on honest human ground-truth. Be brutal.
                        We need to know what we got right, and exactly where we failed.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-12 sm:space-y-16">
                    {/* Part 1: The Metrics */}
                    <div className="space-y-10 sm:space-y-12">
                        {[
                            { id: 'specificity', label: 'Specificity', question: 'Did this feel like a generic horoscope, or unique to your biometrics?' },
                            { id: 'accuracy', label: 'Accuracy', question: 'How accurately did the "Synthesis" describe your internal world?' },
                            { id: 'relevance', label: 'Relevance', question: 'Is this guidance useful for your current life trajectory?' }
                        ].map((field) => (
                            <div key={field.id} className="border-b border-black/5 pb-8">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 mb-6">
                                    <div>
                                        <h4 className="text-lg font-light text-black uppercase tracking-widest mb-2">{field.label}</h4>
                                        <p className="text-sm text-black/50 font-light">{field.question}</p>
                                    </div>
                                    <div className="text-right hidden md:block">
                                        <span className="text-sm font-medium text-black">{getMetricLabel(field.id, metrics[field.id])}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between gap-2">
                                    {[1, 2, 3, 4, 5].map((val) => (
                                        <button
                                            key={val}
                                            type="button"
                                            onClick={() => handleMetric(field.id, val)}
                                            className={`flex-1 h-11 sm:h-14 border transition-all rounded-none text-base sm:text-lg font-light ${metrics[field.id] === val
                                                    ? 'bg-black border-black text-white'
                                                    : 'bg-white border-black/10 text-black/40 hover:border-black/50 hover:text-black'
                                                }`}
                                        >
                                            {val}
                                        </button>
                                    ))}
                                </div>
                                <div className="md:hidden mt-2 text-center">
                                    <span className="text-sm font-medium text-black">{getMetricLabel(field.id, metrics[field.id])}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Part 2: The Audit */}
                    <div className="grid md:grid-cols-2 gap-8 sm:gap-12">
                        <div>
                            <label className="block text-base sm:text-lg font-light text-black uppercase tracking-widest mb-4">
                                Skepticism & Inaccuracies
                            </label>
                            <p className="text-sm text-black/50 font-light mb-4">
                                Where did the reading drift into fiction? What felt "hallucinated" or completely misaligned?
                            </p>
                            <textarea
                                value={feedback.skepticism}
                                onChange={(e) => setFeedback({ ...feedback, skepticism: e.target.value })}
                                placeholder="The part about the career path was totally off..."
                                className="w-full h-40 sm:h-48 p-4 sm:p-6 bg-black/5 border-0 text-black font-light focus:ring-1 focus:ring-black transition-all rounded-none placeholder-black/30 resize-none text-base sm:text-lg"
                            />
                        </div>

                        <div>
                            <label className="block text-base sm:text-lg font-light text-black uppercase tracking-widest mb-4">
                                Reflections & Insights
                            </label>
                            <p className="text-sm text-black/50 font-light mb-4">
                                What is the one thought or perspective from this experience that you want to remember?
                            </p>
                            <textarea
                                value={feedback.insight}
                                onChange={(e) => setFeedback({ ...feedback, insight: e.target.value })}
                                placeholder="It made me realize that..."
                                className="w-full h-40 sm:h-48 p-4 sm:p-6 bg-black/5 border-0 text-black font-light focus:ring-1 focus:ring-black transition-all rounded-none placeholder-black/30 resize-none text-base sm:text-lg"
                            />
                        </div>
                    </div>

                    <div className="pt-8">
                        <button
                            type="submit"
                            disabled={!metrics.accuracy || !metrics.relevance || !metrics.specificity || submitting}
                            className="w-full px-6 sm:px-8 py-4 sm:py-6 bg-black text-white text-base sm:text-lg md:text-xl font-light hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed rounded-none tracking-wide"
                        >
                            {submitting ? 'Streaming Data to Confluent...' : 'Submit Calibration Data'}
                        </button>
                        <p className="text-center text-xs text-black/30 mt-4 font-light uppercase tracking-widest">
                            ID: {submissionId} • Stream: palm-feedback-v1
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
}

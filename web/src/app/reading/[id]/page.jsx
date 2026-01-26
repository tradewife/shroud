import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import FeedbackForm from '../../components/FeedbackForm';

export default function ReadingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [reading, setReading] = useState(null);

  useEffect(() => {
    let timeoutId;
    let attempts = 0;
    const maxAttempts = 30; // 1 minute timeout

    const fetchReading = async () => {
      try {
        const response = await fetch(`http://localhost:4002/api/reading/${id}`);

        if (response.status === 202) {
          // Still processing
          if (attempts < maxAttempts) {
            attempts++;
            timeoutId = setTimeout(fetchReading, 2000);
          } else {
            setLoading(false); // Stop loading, will show "Reading not found"
          }
          return;
        }

        const data = await response.json();
        if (data && data.status === 'processing') {
          // Handle case where API returns 200 but body indicates processing
          if (attempts < maxAttempts) {
            attempts++;
            timeoutId = setTimeout(fetchReading, 2000);
          } else {
            setLoading(false);
          }
          return;
        }

        if (data && data.hand_classification) {
          setReading(data);
          setLoading(false);
        } else {
          // Unexpected format or not found
          setLoading(false);
        }

      } catch (error) {
        console.error('Failed to fetch reading:', error);
        setLoading(false);
      }
    };

    fetchReading();

    return () => clearTimeout(timeoutId);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-black mb-4" />
          <h2
            className="text-xl sm:text-2xl font-light text-black/80"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Analyzing your palm...
          </h2>
          <p className="text-sm sm:text-base text-black/60 font-light mt-2">
            Gemini is examining your hand's unique features
          </p>
        </div>
      </div>
    );
  }

  if (!reading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2
            className="text-2xl sm:text-3xl font-light text-black/80 mb-4"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Reading not found
          </h2>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-black text-white text-base font-light hover:opacity-80 transition-opacity rounded-none"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-black/10 py-5 px-6 md:px-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <a
            href="/"
            className="text-2xl sm:text-3xl font-light hover:opacity-60 transition-opacity"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            DataPalm
          </a>
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 bg-black/5 rounded-full">
              <span className="text-xs font-light text-black/60">
                Confidence: {Math.round(reading.confidence_score * 100)}%
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 md:px-8 py-12 md:py-16">
        <div className="mb-12 md:mb-16">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-light mb-4 leading-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Your Palm Reading
          </h1>
          <p className="text-base sm:text-lg text-black/70 font-light">
            Analyzed using frameworks from Western, Chinese, and Indian chiromancy traditions
          </p>
        </div>

        <section className="mb-12 md:mb-16 p-6 sm:p-8 border border-black/10 rounded-none">
          <h2 className="text-2xl sm:text-3xl font-light mb-4" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Hand Classification
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
            <span className="text-4xl sm:text-5xl font-light">{reading.hand_classification.type}</span>
            <span className="text-base text-black/60 font-light">Hand Type</span>
          </div>
          <p className="text-sm text-black/50 font-light mt-4">
            {reading.hand_classification.type} hands are characterized by practical, grounded energy and tactile sensitivity.
          </p>
        </section>

        <section className="mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl font-light mb-8" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Major Lines
          </h2>
          <div className="space-y-8">
            {Object.entries(reading.major_lines).map(([lineName, lineData]) => (
              <div key={lineName} className="border-l-4 border-black pl-6">
                <h3 className="text-xl sm:text-2xl font-light mb-3 capitalize" style={{ fontFamily: "'Instrument Serif', serif" }}>
                  {lineName.replace('_', ' ')}
                </h3>
                <p className="text-base sm:text-lg text-black/80 font-light leading-relaxed">
                  {lineData.interpretation}
                </p>
                {lineData.characteristics && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {lineData.characteristics.map((char, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-black/5 text-sm font-light text-black/70 rounded-full"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 md:mb-16 p-6 sm:p-8 md:p-10 bg-black text-white rounded-none">
          <h2 className="text-3xl sm:text-4xl font-light mb-6" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Synthesis
          </h2>
          <p className="text-lg sm:text-xl font-light leading-relaxed text-white/90">
            {reading.synthesis}
          </p>
        </section>

        <section className="mb-12 md:mb-16 p-6 bg-black/5 rounded-none">
          <h3 className="text-sm font-light text-black/60 uppercase tracking-widest mb-3">
            Analysis Notes
          </h3>
          <p className="text-base font-light text-black/70">
            {reading.caveats}
          </p>
        </section>

        {/* Feedback Section */}
        <FeedbackForm submissionId={id} />

        <section className="border-t border-black/10 pt-12">
          <h2 className="text-2xl sm:text-3xl font-light mb-6" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Your Contribution
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border border-black/10 rounded-none">
              <div className="text-3xl sm:text-4xl font-light mb-2">#1,247</div>
              <p className="text-sm text-black/60 font-light">
                Your position in the research database
              </p>
            </div>
            <div className="p-6 border border-black/10 rounded-none">
              <div className="text-3xl sm:text-4xl font-light mb-2">34%</div>
              <p className="text-sm text-black/60 font-light">
                Share your hand type ({reading.hand_classification.type}) with other participants
              </p>
            </div>
            <div className="p-6 border border-black/10 rounded-none">
              <div className="text-3xl sm:text-4xl font-light mb-2">Rare</div>
              <p className="text-sm text-black/60 font-light">
                Independent gap detected (found in 18% of submissions)
              </p>
            </div>
          </div>
        </section>

        <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate('/upload')}
            className="w-full sm:w-auto px-8 py-4 bg-black text-white text-base font-light hover:opacity-80 transition-opacity rounded-none"
          >
            Submit Another Palm
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full sm:w-auto px-8 py-4 border border-black text-black text-base font-light hover:bg-black hover:text-white transition-colors rounded-none"
          >
            Back to Home
          </button>
        </div>
      </main>

      <footer className="border-t border-black/10 py-10 md:py-12 px-6 md:px-8 mt-16 md:mt-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-black/50 font-light">
            Analysis powered by Confluent streaming + Google Cloud Vertex AI (Gemini 3 Pro)
          </p>
        </div>
      </footer>
    </div >
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router';

export default function UploadPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState('');
    const [handType, setHandType] = useState('left');
    const [isDominant, setIsDominant] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const response = await fetch('http://localhost:4002/api/submit-palm', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email,
                    hand_type: handType,
                    is_dominant: isDominant,
                    // In a real app we'd send the actual base64 image here
                    image_data: previewUrl ? previewUrl.substring(0, 100) + '...' : ''
                }),
            });

            const data = await response.json();
            navigate(`/reading/${data.submission_id}`);
        } catch (error) {
            console.error('Submission failed:', error);
            // Fallback for demo if API is down
            const submissionId = `palm_${Date.now()}`;
            await new Promise(resolve => setTimeout(resolve, 1500));
            navigate(`/reading/${submissionId}`);
        } finally {
            setSubmitting(false);
        }
    };

    const isFormValid = email && selectedFile && email.includes('@');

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
                    <p className="text-sm text-black/50 font-light">Research Beta</p>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-6 md:px-8 py-12 md:py-16">
                <div className="mb-12">
                    <h1
                        className="text-4xl sm:text-5xl md:text-6xl font-light mb-6 leading-tight"
                        style={{ fontFamily: "'Instrument Serif', serif" }}
                    >
                        Submit Your Palm
                    </h1>
                    <p className="text-base sm:text-lg text-black/70 font-light leading-relaxed">
                        Join the research study. Your anonymized palm reading will help us understand patterns across thousands of participants.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10">
                    <div>
                        <label htmlFor="email" className="block text-base font-light text-black/80 mb-3 tracking-wide uppercase">
                            Your Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="researcher@example.com"
                            className="w-full px-6 py-4 bg-white border border-black/20 text-black text-base placeholder-black/40 font-light focus:outline-none focus:border-black transition-colors rounded-none"
                            required
                        />
                        <p className="text-sm text-black/50 font-light mt-2">
                            We'll send you a link to view your results.
                        </p>
                    </div>

                    <div>
                        <label htmlFor="palm-image" className="block text-base font-light text-black/80 mb-3 tracking-wide uppercase">
                            Palm Image
                        </label>

                        <div className="mb-4 p-4 sm:p-5 bg-black/5 rounded-none">
                            <h3 className="text-sm font-light text-black/70 mb-2">
                                📸 For best results:
                            </h3>
                            <ul className="text-sm text-black/60 font-light space-y-1 ml-4">
                                <li>• Well-lit environment (natural light preferred)</li>
                                <li>• Open hand, fingers spread</li>
                                <li>• Clear view of palm lines</li>
                                <li>• Avoid harsh shadows</li>
                            </ul>
                        </div>

                        <input
                            id="palm-image"
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                        />

                        {previewUrl ? (
                            <div className="relative border border-black/20 p-4 rounded-none">
                                <img
                                    src={previewUrl}
                                    alt="Palm preview"
                                    className="w-full max-h-72 sm:max-h-96 object-contain"
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSelectedFile(null);
                                        setPreviewUrl('');
                                    }}
                                    className="absolute top-2 right-2 px-4 py-2 bg-white border border-black text-black text-sm font-light hover:bg-black hover:text-white transition-colors rounded-none"
                                >
                                    Remove
                                </button>
                            </div>
                        ) : (
                            <label
                                htmlFor="palm-image"
                                className="block border-2 border-dashed border-black/30 p-8 sm:p-12 text-center cursor-pointer hover:border-black/60 transition-colors rounded-none"
                            >
                                <div className="space-y-3">
                                    <svg
                                        className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-black/40"
                                        stroke="currentColor"
                                        fill="none"
                                        viewBox="0 0 48 48"
                                    >
                                        <path
                                            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <div className="text-sm text-black/60 font-light">
                                        <span className="text-black">Click to upload</span> or drag and drop
                                    </div>
                                    <p className="text-xs text-black/50 font-light">
                                        PNG, JPG up to 10MB
                                    </p>
                                </div>
                            </label>
                        )}
                    </div>

                    <div>
                        <label className="block text-base font-light text-black/80 mb-3 tracking-wide uppercase">
                            Hand Type
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setHandType('left')}
                                className={`px-6 py-4 border text-sm sm:text-base font-light transition-colors rounded-none ${handType === 'left' ? 'bg-black text-white border-black' : 'bg-white text-black border-black/20 hover:border-black'
                                    }`}
                            >
                                Left Hand
                            </button>
                            <button
                                type="button"
                                onClick={() => setHandType('right')}
                                className={`px-6 py-4 border text-sm sm:text-base font-light transition-colors rounded-none ${handType === 'right' ? 'bg-black text-white border-black' : 'bg-white text-black border-black/20 hover:border-black'
                                    }`}
                            >
                                Right Hand
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="flex items-center space-x-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={isDominant}
                                onChange={(e) => setIsDominant(e.target.checked)}
                                className="w-5 h-5 border border-black/30 rounded-none cursor-pointer"
                            />
                            <span className="text-sm sm:text-base font-light text-black/80">
                                This is my dominant hand
                            </span>
                        </label>
                    </div>

                    <div className="border-t border-black/10 pt-8">
                        <label className="flex items-start space-x-3 cursor-pointer">
                            <input
                                type="checkbox"
                                required
                                className="w-5 h-5 border border-black/30 rounded-none cursor-pointer mt-0.5"
                            />
                            <span className="text-sm font-light text-black/70 leading-relaxed">
                                I consent to contributing my anonymized palm data to this research study. I understand my image will be analyzed by AI and aggregated findings may be published.
                            </span>
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={!isFormValid || submitting}
                        className="w-full px-8 py-5 bg-black text-white text-base sm:text-lg font-light hover:opacity-80 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed rounded-none"
                    >
                        {submitting ? 'Submitting...' : 'Analyze My Palm'}
                    </button>
                </form>
            </main>

            <footer className="border-t border-black/10 py-10 md:py-12 px-6 md:px-8 mt-16 md:mt-24">
                <div className="max-w-3xl mx-auto text-center">
                    <p className="text-sm text-black/50 font-light">
                        Powered by Confluent + Google Cloud Vertex AI (Gemini 3 Pro)
                    </p>
                </div>
            </footer>
        </div>
    );
}

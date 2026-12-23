import React, { useState, useEffect } from 'react';
import { InteractiveBackground } from '../components/InteractiveBackground';
import { AppModule } from '../types';
import { ArrowLeft, Download, Eye } from 'lucide-react';
import { getDocumentDownloadName, isDocumentAvailable, LIBRARY_DOCUMENTS } from '../content/brochures';

interface BrochuresPageProps {
    onNavigate: (module: AppModule) => void;
}

export const BrochuresPage: React.FC<BrochuresPageProps> = ({ onNavigate }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="min-h-screen bg-black text-white overflow-hidden font-sans selection:bg-[#66FF66] selection:text-black">
            <div className="fixed inset-0 z-0 pointer-events-none">
                <InteractiveBackground
                    hue={120}
                    saturation={70}
                    density={1.05}
                    maxStroke={5}
                    forceStrength={27}
                    spacing={17}
                    magnifierRadius={600}
                />
            </div>
            <div className="noise-bg" />

            <div className="fixed top-0 left-0 right-0 z-50 px-6 py-6 transition-all duration-300">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <button type="button" onClick={() => onNavigate(AppModule.HOME)} className="group flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#9AA3AD] hover:text-white transition-colors uppercase">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#66FF66] group-hover:bg-[#66FF66] transition-all duration-300">
                            <ArrowLeft className="w-3 h-3 text-[#9AA3AD] group-hover:text-black transition-colors" />
                        </div>
                        <span className="group-hover:translate-x-1 transition-transform duration-300">Back to OS³</span>
                    </button>
                </div>
            </div>

            <div className="relative z-10 pt-32 pb-20 flex flex-col items-center text-center">
                <h1 className="font-orbitron font-bold tracking-tight text-4xl md:text-6xl lg:text-7xl text-white mb-4">
                    JB³ LIBRARY
                </h1>
                <p className="mx-6 mt-4 max-w-3xl rounded-md bg-white/95 px-4 py-2 text-xs uppercase tracking-[0.2em] text-black shadow-sm">Product briefs, technical documents, corporate material and intelligence resources.</p>
            </div>

            {/* Brochure Grid */}
            <section className={`relative z-10 py-10 border-t border-white/5 transition-all duration-1000 delay-300 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {LIBRARY_DOCUMENTS.map((brochure, idx) => (
                            <div
                                key={brochure.id}
                                className="glass rounded-3xl h-full group hover:shadow-2xl hover:shadow-[#66FF66]/10 transition-all duration-700 hover:border-[#66FF66]/40 relative overflow-hidden"
                                style={{ transitionDelay: `${idx * 100}ms` }}
                            >
                                {/* Background Image with Gradient Overlay */}
                                {brochure.imageUrl && (
                                    <div className="absolute inset-0 z-0">
                                        <div className="absolute inset-0 bg-black/45 backdrop-blur-sm group-hover:opacity-40 transition-opacity duration-700 pointer-events-none z-10" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-80 pointer-events-none z-10" />
                                        <img
                                            src={brochure.imageUrl}
                                            alt=""
                                            className="absolute inset-0 w-full h-full object-cover opacity-55 md:opacity-65 contrast-110 brightness-110 group-hover:scale-105 transition-transform duration-1000 ease-out grayscale group-hover:grayscale-0"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </div>
                                )}

                                <div className="relative z-10 flex flex-col h-full p-5">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="w-6 h-6 flex items-center justify-center">
                                            <img
                                                src="https://upload.wikimedia.org/wikipedia/commons/8/87/PDF_file_icon.svg"
                                                alt="PDF"
                                                className="w-full h-full object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-300"
                                            />
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="mb-1 text-right text-[9px] font-black uppercase tracking-[0.2em] text-[#66FF66]">{brochure.fileSize ?? brochure.category}</span>
                                            <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-white/20">Ref: {brochure.id.slice(0, 4)}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-display font-semibold mb-2 tracking-wide text-white group-hover:text-[#66FF66] transition-colors">{brochure.title}</h3>
                                    <div className="w-10 h-px bg-[#66FF66] mb-3 opacity-30 group-hover:opacity-100 transition-opacity"></div>
                                    <p className="text-white/80 leading-relaxed mb-5 flex-grow text-[11px] font-medium max-w-[95%] group-hover:text-white transition-colors duration-500">
                                        {brochure.description}
                                    </p>
                                    {isDocumentAvailable(brochure) ? (
                                        <div className="mt-auto flex gap-2">
                                            <a
                                                href={brochure.pdfUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/5 bg-white/5 py-2 text-[8px] font-black uppercase tracking-[0.2em] text-[#9AA3AD] transition-all duration-300 hover:bg-white/10 hover:text-white"
                                            >
                                                <Eye className="h-3.5 w-3.5" /> Preview
                                            </a>
                                            <a
                                                href={brochure.pdfUrl}
                                                download={getDocumentDownloadName(brochure)}
                                                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#66FF66] py-2 text-[8px] font-black uppercase tracking-[0.2em] text-black shadow-xl shadow-[#66FF66]/10 transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[#66FF66]/30"
                                            >
                                                <Download className="h-3.5 w-3.5" /> Download
                                            </a>
                                        </div>
                                    ) : (
                                        <div className="mt-auto rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-center text-[9px] font-black uppercase tracking-[0.18em] text-white/50" role="status">
                                            Document being updated
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="border-t border-white/5 mt-24" />

            <style>{`
                .stroke-text {
                    -webkit-text-stroke: 1px rgba(102, 255, 102, 0.4);
                }
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
                
                .font-display { font-family: 'Poppins', sans-serif; }
                
                .glass {
                    background: #121620;
                    border: 1px solid rgba(192, 192, 192, 0.12);
                    transition: border-color 0.3s ease, transform 0.3s ease;
                }

                .glass:hover {
                    border-color: #66FF66;
                    transform: translateY(-4px);
                }
                
                .noise-bg {
                    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
                    opacity: 0.03;
                    pointer-events: none;
                    position: fixed;
                    inset: 0;
                    z-index: 50;
                }
            `}</style>
        </div>
    );
};

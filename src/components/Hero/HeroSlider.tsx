import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const VIDEOS = [
    "/vedio1.mp4",
    "/vedio2.mp4",
    "/vedio3.mp4"
];

const SLIDES = [
    {
        title: "Building More Than Structures",
        subtitle: "Shaping Malawi's Future",
        description: "Delivering world-class infrastructure, residential developments, and engineering excellence across the region.",
        cta: "Explore Our Milestones",
        tagline: "EST. 2004"
    },
    {
        title: "World-Class Engineering",
        subtitle: "Precision & Innovation",
        description: "From concept to concrete, we deliver precision engineering and sustainable construction solutions for large-scale projects.",
        cta: "View Our Projects",
        tagline: "EXCELLENCE IN MOTION"
    },
    {
        title: "Sustainable Infrastructure",
        subtitle: "Connecting Communities",
        description: "Bridging the gap with modern, durable infrastructure that paves the way for a brighter economic future.",
        cta: "Our Expertise",
        tagline: "FUTURE READY"
    }
];

const HeroSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
        }, 8000); // 8 seconds per slide
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative h-screen w-full overflow-hidden bg-slate-900">
            {/* Video Backgrounds */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0"
                >
                    <div className="absolute inset-0 bg-black/50 z-10" />
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover"
                    >
                        <source src={VIDEOS[currentSlide]} type="video/mp4" />
                    </video>
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-4xl"
                    >
                        <motion.span
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="inline-block px-4 py-1 border border-white/30 rounded-full text-white/80 text-xs font-bold tracking-[0.2em] mb-6 backdrop-blur-sm"
                        >
                            {SLIDES[currentSlide].tagline}
                        </motion.span>

                        <h1 className="text-4xl md:text-7xl font-bold text-white mb-4 leading-tight">
                            {SLIDES[currentSlide].title} — <br />
                            <span className="text-primary-foreground drop-shadow-lg">{SLIDES[currentSlide].subtitle}</span>
                        </h1>

                        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                            {SLIDES[currentSlide].description}
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group flex items-center gap-2 bg-transparent border border-white text-white px-8 py-4 rounded-md font-semibold hover:bg-white hover:text-black transition-all duration-300"
                        >
                            {SLIDES[currentSlide].cta}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                    </motion.div>
                </AnimatePresence>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-10"
                >
                    <ChevronDown className="text-white/50 w-8 h-8" />
                </motion.div>

                {/* Slide Indicators */}
                <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                    {SLIDES.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={cn(
                                "w-1.5 h-12 rounded-full transition-all duration-500",
                                currentSlide === index ? "bg-white h-16" : "bg-white/30 hover:bg-white/50"
                            )}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HeroSlider;

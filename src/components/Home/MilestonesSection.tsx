import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoveRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Roads", "Buildings", "Bridges"];

const PROJECTS = [
    {
        title: "Lilongwe City Expansion",
        category: "Roads",
        image: "https://images.unsplash.com/photo-1541888941259-7a94967f46fa?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Modern Glass Corporate Hub",
        category: "Buildings",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Shire River Bridge Construction",
        category: "Bridges",
        image: "https://images.unsplash.com/photo-1545139041-9457c7937cd2?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Northern Highway Reconstruction",
        category: "Roads",
        image: "https://images.unsplash.com/photo-1538332155093-f117c76cc133?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Central Plateau Bridge",
        category: "Bridges",
        image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Urban Skyline Apartments",
        category: "Buildings",
        image: "https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80&w=800",
    },
];

const MilestonesSection = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = activeCategory === "All"
        ? PROJECTS
        : PROJECTS.filter(p => p.category === activeCategory);

    return (
        <section id="projects" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-2">Our Milestones</h2>
                        <p className="text-slate-500">Engineering Malawi's Future since 1998.</p>
                    </div>

                    <div className="flex flex-wrap gap-2 lg:bg-slate-50 p-1 rounded-full">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-6 py-2 rounded-full text-sm font-bold transition-all duration-300",
                                    activeCategory === cat
                                        ? "bg-primary text-white shadow-md shadow-primary/20"
                                        : "text-slate-500 hover:text-primary hover:bg-slate-100"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.title}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-square overflow-hidden rounded-2xl mb-4 bg-slate-100">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                                        <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-primary hover:text-white transition-colors">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-500 text-sm font-medium">{project.category}</p>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="text-center mt-16">
                    <button className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all pb-2 border-b-2 border-primary/10 hover:border-primary">
                        View Full Portfolio <MoveRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default MilestonesSection;

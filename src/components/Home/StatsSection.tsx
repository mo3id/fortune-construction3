import { motion } from "framer-motion";
import { Route, Home, Award, Briefcase } from "lucide-react";

const STATS = [
    {
        value: "1,500+",
        label: "KM OF ROADS",
        icon: Route,
    },
    {
        value: "2,000+",
        label: "FAMILIES HOUSED",
        icon: Home,
    },
    {
        value: "20+",
        label: "YEARS EXPERIENCE",
        icon: Award,
    },
    {
        value: "500+",
        label: "PROJECTS DELIVERED",
        icon: Briefcase,
    },
];

const StatsSection = () => {
    return (
        <section className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-primary font-bold text-xs tracking-widest uppercase mb-4 block">
                        Our National Impact
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
                        Engineering a better tomorrow through measurable results.
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {STATS.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-xl transition-all duration-300"
                        >
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                                <stat.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                            </div>
                            <span className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">
                                {stat.value}
                            </span>
                            <span className="text-slate-500 font-semibold text-xs tracking-wider uppercase">
                                {stat.label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;

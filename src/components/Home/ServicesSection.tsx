import { motion } from "framer-motion";
import { MoveRight, Truck, Building2, Construction } from "lucide-react";

const SERVICES = [
    {
        title: "Roads & Infrastructure",
        description: "Connecting communities through durable asphalt, precision paving solutions, and high-scale civil engineering.",
        icon: Truck,
    },
    {
        title: "Building & Commercial",
        description: "State-of-the-art vertical construction for modern businesses, commercial hubs, and high-rise developments.",
        icon: Building2,
    },
    {
        title: "Bridges & Structural Works",
        description: "Engineering marvels designed for longevity, safety, and structural integrity across challenging terrains.",
        icon: Construction,
    },
];

const ServicesSection = () => {
    return (
        <section id="services" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-primary font-bold text-xs tracking-widest uppercase mb-4 block">
                            Our Expertise
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
                            Precision Services for Complex Challenges
                        </h2>
                    </div>
                    <a href="#all-services" className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                        View All Services <MoveRight className="w-5 h-5" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {SERVICES.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="p-8 rounded-2xl border border-slate-100 hover:border-primary/20 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-500" />

                            <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-300">
                                <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-4">
                                {service.title}
                            </h3>

                            <p className="text-slate-600 leading-relaxed mb-8">
                                {service.description}
                            </p>

                            <div className="w-12 h-1 bg-slate-100 group-hover:w-full group-hover:bg-primary/20 transition-all duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;

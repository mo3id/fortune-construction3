import { motion } from "framer-motion";

const PARTNERS = [
    { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
    { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
    { name: "IBM", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" },
    { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" },
    { name: "Intel", logo: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Intel-logo.svg" },
    { name: "Deloitte", logo: "https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg" },
];

const PartnersSection = () => {
    return (
        <section className="py-20 bg-white border-t border-slate-50">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-center text-slate-400 font-bold text-sm tracking-widest uppercase mb-12">
                    Valued Partners
                </h2>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {PARTNERS.map((partner) => (
                        <motion.img
                            key={partner.name}
                            src={partner.logo}
                            alt={partner.name}
                            className="h-8 md:h-10 w-auto object-contain transition-all hover:scale-110"
                            whileHover={{ scale: 1.1 }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnersSection;

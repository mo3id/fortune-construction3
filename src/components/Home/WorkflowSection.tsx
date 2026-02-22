import { motion } from "framer-motion";

const STEPS = [
    {
        num: "01",
        tag: "Initiation",
        title: "Concept & Design",
        description: "Initial blueprinting and architectural planning. We collaborate closely with stakeholders to visualize the project scope.",
    },
    {
        num: "02",
        tag: "Sourcing",
        title: "Procurement & Logistics",
        description: "Sourcing premium materials within Malawi and abroad. We handle complex logistics to ensure materials arrive on time.",
    },
    {
        num: "03",
        tag: "Execution",
        title: "Construction Phase",
        description: "Execution with on-site precision management. Our skilled workforce brings the blueprints to life with strict safety protocols.",
    },
    {
        num: "04",
        tag: "Delivery",
        title: "Quality Assurance & Handover",
        description: "Final rigorous testing before key delivery. We ensure every bolt and beam meets international standards.",
    },
];

const WorkflowSection = () => {
    return (
        <section className="py-24 bg-slate-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <span className="text-primary font-bold text-xs tracking-widest uppercase mb-4 block">
                        Workflow
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
                        The Project Journey
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        From the first sketch to the final ribbon cutting, our process ensures transparency, quality, and timely delivery.
                    </p>
                </div>

                <div className="relative">
                    {/* Central Line */}
                    <div className="absolute left-[50%] top-0 bottom-0 w-px bg-slate-200 hidden lg:block" />

                    <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-1 gap-12">
                        {STEPS.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className={`relative flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                                    }`}
                            >
                                {/* Content */}
                                <div className={`flex-1 w-full lg:w-1/2 ${index % 2 === 0 ? "text-center lg:text-right" : "text-center lg:text-left"
                                    }`}>
                                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                        <span className="text-primary font-bold text-sm mb-2 block">{step.num}. {step.tag}</span>
                                        <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                                        <p className="text-slate-600 leading-relaxed">{step.description}</p>
                                    </div>
                                </div>

                                {/* Dot */}
                                <div className="relative z-10 w-12 h-12 bg-white rounded-full border-4 border-slate-50 flex items-center justify-center shadow-sm">
                                    <div className="w-3 h-3 bg-primary rounded-full" />
                                </div>

                                {/* Empty Spacer for Desktop Layout */}
                                <div className="flex-1 hidden lg:block w-1/2" />
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-20">
                    <button className="bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-primary/20 hover:shadow-xl transition-all">
                        Start Your Project
                    </button>
                </div>
            </div>
        </section>
    );
};

export default WorkflowSection;

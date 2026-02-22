import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const formSchema = z.object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    service: z.string().min(1, "Please select a service"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

const QuoteForm = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        console.log("Form data:", data);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitted(true);
        reset();
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Request a Consultation</h2>
                    <p className="text-slate-600">Have a project in mind? Let's discuss how we can build it together.</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 shadow-xl relative overflow-hidden"
                >
                    {isSubmitted && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 bg-primary z-20 flex flex-col items-center justify-center text-white p-6 text-center"
                        >
                            <CheckCircle2 className="w-16 h-16 mb-4" />
                            <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                            <p>Your request has been sent successfully. We'll get back to you shortly.</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Full Name</label>
                                <input
                                    {...register("fullName")}
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.fullName ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all`}
                                    placeholder="John Doe"
                                />
                                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Email Address</label>
                                <input
                                    {...register("email")}
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all`}
                                    placeholder="john@example.com"
                                />
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Service Required</label>
                            <select
                                {...register("service")}
                                className={`w-full px-4 py-3 rounded-xl border ${errors.service ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white`}
                            >
                                <option value="">Select a service</option>
                                <option value="roads">Roads & Infrastructure</option>
                                <option value="buildings">Building & Commercial</option>
                                <option value="bridges">Bridges & Structural Works</option>
                                <option value="consulting">Consulting & Planning</option>
                            </select>
                            {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Tell us about your project</label>
                            <textarea
                                {...register("message")}
                                rows={5}
                                className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none`}
                                placeholder="Project details..."
                            />
                            {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                        >
                            {isSubmitting ? "Sending..." : "Send Request"}
                            <Send className="w-5 h-5" />
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default QuoteForm;

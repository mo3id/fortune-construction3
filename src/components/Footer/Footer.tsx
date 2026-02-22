import { HardHat, Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-[#0019A8] text-white pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                {/* Brand */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <div className="bg-white p-2 rounded-lg">
                            <HardHat className="w-6 h-6 text-[#0019A8]" />
                        </div>
                        <span className="font-bold text-2xl tracking-tight">Fortune</span>
                    </div>
                    <p className="text-white/70 leading-relaxed max-w-xs">
                        Delivering world-class infrastructure solutions across Malawi. We build the foundations for economic growth and community development with precision and integrity.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                            <Facebook className="w-5 h-5" />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                            <Twitter className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-bold text-lg mb-6">Quick Links</h3>
                    <ul className="space-y-4 text-white/70">
                        <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#projects" className="hover:text-white transition-colors">Our Projects</a></li>
                        <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">News & Insights</a></li>
                    </ul>
                </div>

                {/* Contact Us */}
                <div>
                    <h3 className="font-bold text-lg mb-6">Contact Us</h3>
                    <ul className="space-y-4">
                        <li className="flex gap-4">
                            <MapPin className="w-5 h-5 text-white/50 shrink-0" />
                            <span className="text-white/70">Fortune Tower, Area 4, Lilongwe, Malawi</span>
                        </li>
                        <li className="flex gap-4">
                            <Phone className="w-5 h-5 text-white/50 shrink-0" />
                            <span className="text-white/70">+265 1 772 400</span>
                        </li>
                        <li className="flex gap-4">
                            <Mail className="w-5 h-5 text-white/50 shrink-0" />
                            <span className="text-white/70">info@fortune.mw</span>
                        </li>
                    </ul>
                </div>

                {/* Map Placeholder */}
                <div className="space-y-6">
                    <h3 className="font-bold text-lg mb-6">Our Headquarters</h3>
                    <div className="aspect-[4/3] bg-white/10 rounded-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-4 h-4 bg-white rounded-full animate-ping absolute" />
                            <div className="w-4 h-4 bg-white rounded-full relative z-10" />
                            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400" className="opacity-20 object-cover w-full h-full grayscale" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
                <p>© 2024 Fortune Construction. All rights reserved.</p>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

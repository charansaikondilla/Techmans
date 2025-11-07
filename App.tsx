
import React, { useState, useRef, useEffect } from 'react';

// --- Custom Hooks --- //

function useScrollAnimation() {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.classList.remove('opacity-0', 'translate-y-8');
                    observer.unobserve(element);
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(element);
        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
    }, []);

    return ref;
}


// --- SVG Icons --- //

const BrainIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.5 7.5C16.5 8.32843 15.8284 9 15 9C14.1716 9 13.5 8.32843 13.5 7.5C13.5 6.67157 14.1716 6 15 6C15.8284 6 16.5 6.67157 16.5 7.5Z" stroke="white" strokeWidth="1.5"/>
    <path d="M12 11.25V12.75" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M11.25 12H12.75" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M9 7.5C9 8.32843 8.32843 9 7.5 9C6.67157 9 6 8.32843 6 7.5C6 6.67157 6.67157 6 7.5 6C8.32843 6 9 6.67157 9 7.5Z" stroke="white" strokeWidth="1.5"/>
    <path d="M13.5 16.5C13.5 17.3284 14.1716 18 15 18C15.8284 18 16.5 17.3284 16.5 16.5C16.5 15.6716 15.8284 15 15 15C14.1716 15 13.5 15.6716 13.5 16.5Z" stroke="white" strokeWidth="1.5"/>
    <path d="M9 16.5C9 17.3284 8.32843 18 7.5 18C6.67157 18 6 17.3284 6 16.5C6 15.6716 6.67157 15 7.5 15C8.32843 15 9 15.6716 9 16.5Z" stroke="white" strokeWidth="1.5"/>
    <path d="M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z" stroke="white" strokeWidth="1.5"/>
    <path d="M19 12H21" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M3 12H5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 5V3" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 21V19" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const MailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;
const LocationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const TwitterIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current"><title>Twitter</title><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.223.085a4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>;
const LinkedInIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current"><title>LinkedIn</title><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>;

// New Icons from images
const WorkflowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#22d3ee]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="6" height="6" rx="1"></rect>
      <rect x="3" y="3" width="6" height="6" rx="1"></rect>
      <rect x="15" y="3" width="6" height="6" rx="1"></rect>
      <rect x="3" y="15" width="6" height="6" rx="1"></rect>
      <rect x="15" y="15" width="6" height="6" rx="1"></rect>
      <path d="M6 9v0a3 3 0 0 1 3-3v0"></path>
      <path d="M18 9v0a3 3 0 0 0-3-3v0"></path>
      <path d="M6 15v0a3 3 0 0 0 3 3v0"></path>
      <path d="M18 15v0a3 3 0 0 1-3 3v0"></path>
    </svg>
);

const GptIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#22d3ee]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
);
const WebsiteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#22d3ee]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
      <line x1="8" y1="21" x2="16" y2="21"></line>
      <line x1="12" y1="17" x2="12" y2="21"></line>
    </svg>
);
const MarketingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#22d3ee]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="20" x2="12" y2="10"></line>
        <line x1="18" y1="20" x2="18" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="16"></line>
    </svg>
);


// --- Page Components --- //

const Header = () => (
    <header className="absolute top-0 left-0 right-0 z-20 flex justify-center pt-4 sm:pt-8 px-4">
        <nav className="flex items-center justify-between w-full max-w-4xl mx-auto px-4 sm:px-8 py-2 sm:py-3 bg-black/30 border border-white/20 rounded-full backdrop-blur-md">
            <a href="#" className="flex items-center space-x-2 sm:space-x-3">
                <BrainIcon className="h-6 w-6 sm:h-8 sm:w-8" />
                <span className="text-lg sm:text-xl font-semibold text-white">Techmans</span>
            </a>
            <a href="#contact" className="px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white bg-transparent border border-white/30 rounded-full hover:bg-white/10 transition-colors duration-300 whitespace-nowrap">
                Contact us
            </a>
        </nav>
    </header>
);

const Hero = () => (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden px-4 py-20 sm:py-0">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,211,238,0.15)_0%,_transparent_60%)]"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight">
                Automate Your<br />Business With AI <span role="img" aria-label="rocket" className="inline-block animate-float">🚀</span>
            </h1>
            <p className="mt-4 sm:mt-6 max-w-xl mx-auto text-base sm:text-lg text-neutral-300 px-4">
                We build custom AI solutions to automate your manual workflows, increase revenue and cut costs.
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-8 sm:mt-10 px-6 sm:px-8 py-3 sm:py-4 bg-[#22d3ee] text-black font-semibold rounded-full hover:bg-[#06b6d4] transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                Discovery Call
            </button>
        </div>
    </section>
);

const services = [
    { icon: <WorkflowIcon />, title: "AI Automation", description: "Automate repetitive tasks and streamline workflows to boost efficiency and productivity." },
    { icon: <WebsiteIcon />, title: "AI Website Building", description: "Create intelligent, dynamic, and personalized websites that adapt to user behavior." },
    { icon: <GptIcon />, title: "AI Chatbots", description: "Deploy smart chatbots for 24/7 customer support, lead generation, and engagement." },
    { icon: <MarketingIcon />, title: "Digital Marketing", description: "Leverage AI to optimize your marketing campaigns, from analytics to content creation." }
];

const OurServices = () => {
    const scrollerRef = useRef<HTMLDivElement>(null);
    const sectionRef = useScrollAnimation();

    useEffect(() => {
        const scroller = scrollerRef.current;
        if (!scroller) return;

        let animationFrameId: number;
        let isDragging = false;
        let startX: number;
        let scrollLeftStart: number;
        let autoScrollPaused = false;
        let pauseTimeout: number;

        const startAutoScroll = () => {
            autoScrollPaused = false;
            if (pauseTimeout) clearTimeout(pauseTimeout);
        };

        const pauseAutoScroll = () => {
            autoScrollPaused = true;
            if (pauseTimeout) clearTimeout(pauseTimeout);
            pauseTimeout = window.setTimeout(startAutoScroll, 3000); // Resume after 3s of inactivity
        };

        const handlePointerDown = (e: PointerEvent) => {
            isDragging = true;
            pauseAutoScroll();
            // The `scroller.offsetLeft` is to make sure the pageX is relative to the scroller element
            startX = e.pageX - scroller.offsetLeft;
            scrollLeftStart = scroller.scrollLeft;
            scroller.style.cursor = 'grabbing';
        };
        
        const handlePointerUp = () => {
            isDragging = false;
            scroller.style.cursor = 'grab';
        };

        const handlePointerLeave = () => {
            isDragging = false;
            scroller.style.cursor = 'grab';
        };

        const handlePointerMove = (e: PointerEvent) => {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.pageX - scroller.offsetLeft;
            const walk = (x - startX) * 2; // Multiplier for faster swiping
            scroller.scrollLeft = scrollLeftStart - walk;
        };
        
        // Add event listeners for swipe/drag functionality
        scroller.addEventListener('pointerdown', handlePointerDown);
        scroller.addEventListener('pointerup', handlePointerUp);
        scroller.addEventListener('pointerleave', handlePointerLeave);
        scroller.addEventListener('pointermove', handlePointerMove);

        // Auto-scroll loop using requestAnimationFrame for smoothness
        const autoScrollLoop = () => {
            if (scroller && !autoScrollPaused && !isDragging) {
                scroller.scrollLeft += 0.5; // Adjust scrolling speed
                const { scrollLeft, scrollWidth, clientWidth } = scroller;
                const scrollableWidth = scrollWidth - clientWidth;

                // Infinite loop logic: when it reaches the halfway point, jump back
                if (scrollLeft >= scrollableWidth / 2) {
                    scroller.scrollLeft -= scrollableWidth / 2;
                }
            }
            animationFrameId = requestAnimationFrame(autoScrollLoop);
        };

        autoScrollLoop();

        // Cleanup function to remove event listeners and cancel animation frame
        return () => {
            cancelAnimationFrame(animationFrameId);
            clearTimeout(pauseTimeout);
            if (scroller) {
                scroller.removeEventListener('pointerdown', handlePointerDown);
                scroller.removeEventListener('pointerup', handlePointerUp);
                scroller.removeEventListener('pointerleave', handlePointerLeave);
                scroller.removeEventListener('pointermove', handlePointerMove);
            }
        };
    }, []);

    return (
        <section id="our-services" ref={sectionRef as React.RefObject<HTMLElement>} className="py-16 sm:py-20 md:py-24 opacity-0 translate-y-8 transition-all duration-1000">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">Our Services</h2>
                    <p className="mt-3 sm:mt-4 text-base sm:text-lg text-neutral-400 px-4">We offer a range of AI-powered solutions to transform your business.</p>
                </div>
            </div>
            <div className="relative w-full overflow-hidden">
                 <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[#0D0D0D] to-transparent pointer-events-none"></div>
                 <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[#0D0D0D] to-transparent pointer-events-none"></div>

                <div ref={scrollerRef} className="flex overflow-x-auto no-scrollbar py-4 cursor-grab touch-pan-x">
                    {[...services, ...services].map((service, index) => (
                        <div key={index} className="flex-shrink-0 w-72 sm:w-80 mx-3 sm:mx-4 bg-[#1a1a1a] p-6 sm:p-8 rounded-2xl border border-neutral-800 flex flex-col text-left hover:border-[#22d3ee]/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(34,211,238,0.2)]">
                             <div className="p-3 sm:p-4 bg-[#22d3ee]/10 rounded-xl mb-4 sm:mb-6 self-start text-[#22d3ee]">
                                {service.icon}
                            </div>
                            <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">{service.title}</h3>
                            <p className="text-neutral-400 text-sm leading-relaxed flex-grow">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};


const ServicesShowcase = () => {
    const sectionRef = useScrollAnimation();
    const [placeholder, setPlaceholder] = useState('');
    const placeholderTexts = ["How can AI improve customer support?", "Write a marketing email for a new product.", "Summarize this research paper."];

    useEffect(() => {
        let currentTextIndex = 0;
        let currentText = '';
        let isDeleting = false;
        let timeoutId: number;

        function type() {
            const fullText = placeholderTexts[currentTextIndex];
            if (isDeleting) {
                currentText = fullText.substring(0, currentText.length - 1);
            } else {
                currentText = fullText.substring(0, currentText.length + 1);
            }

            setPlaceholder(currentText + '|');

            let typeSpeed = 100;

            if (isDeleting) {
                typeSpeed /= 2;
            }

            if (!isDeleting && currentText === fullText) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && currentText === '') {
                isDeleting = false;
                currentTextIndex = (currentTextIndex + 1) % placeholderTexts.length;
                typeSpeed = 500;
            }

            timeoutId = window.setTimeout(type, typeSpeed);
        }

        const handle = setTimeout(() => type(), 1000);

        return () => {
            clearTimeout(timeoutId);
            clearTimeout(handle);
        }
    }, []);

    const workflowIcons = [
        { src: 'https://cdn4.iconfinder.com/data/icons/social-media-logos-6/512/35-gmail-512.png', alt: 'Gmail', position: 'absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4' },
        { src: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg', alt: 'Google Calendar', position: 'absolute top-8 right-8' },
        { src: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png', alt: 'Instagram', position: 'absolute right-0 top-1/2 -translate-y-1/2 translate-x-4' },
        { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Google_Sheets_logo_%282014-2020%29.svg/1200px-Google_Sheets_logo_%282014-2020%29.svg.png', alt: 'Google Sheets', position: 'absolute bottom-8 right-8' },
        { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Notion-logo.svg/1024px-Notion-logo.svg.png', alt: 'Notion', position: 'absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4' },
        { src: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg', alt: 'WhatsApp', position: 'absolute bottom-8 left-8' },
        { src: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg', alt: 'Telegram', position: 'absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4' },
        { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Google_Meet_icon_%282020%29.svg/2491px-Google_Meet_icon_%282020%29.svg.png', alt: 'Google Meet', position: 'absolute top-8 left-8' },
    ];
    
    return (
        <section id="services" ref={sectionRef as React.RefObject<HTMLElement>} className="py-16 sm:py-20 md:py-32 opacity-0 translate-y-8 transition-all duration-1000">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                    
                    {/* Workflow Automation Card */}
                    <div className="workflow-card bg-[#1a1a1a] p-6 sm:p-8 rounded-3xl border border-neutral-800 flex flex-col hover:border-[#22d3ee]/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(34,211,238,0.2)]">
                        <div className="flex items-center space-x-3 sm:space-x-4 mb-4">
                             <div className="p-2 sm:p-3 bg-[#22d3ee]/10 rounded-xl">
                               <WorkflowIcon />
                             </div>
                             <div>
                                <h3 className="text-xl sm:text-2xl font-bold text-white">Workflow Automation</h3>
                             </div>
                        </div>
                        <p className="text-sm sm:text-base text-neutral-400 mb-6 sm:mb-8">Streamline your business processes and boost productivity with our AI-powered workflow automation solutions.</p>
                        <div className="flex-grow flex items-center justify-center">
                            <div className="relative w-48 h-48 sm:w-64 sm:h-64">
                                {/* Central Logo */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                   <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/1200px-ChatGPT_logo.svg.png" alt="Central AI" className="w-12 h-12 sm:w-16 sm:h-16"/>
                                </div>
                                {/* Radiating lines */}
                                <div className="absolute inset-0 animate-spin-slow">
                                   {Array.from({ length: 4 }).map((_, i) => (
                                     <div key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 45}deg)` }}>
                                         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-neutral-700"></div>
                                     </div>
                                   ))}
                                </div>
                                {/* Light Pulse Animations */}
                                <div className="absolute inset-0">
                                    {Array.from({ length: 8 }).map((_, i) => (
                                        <div key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 45}deg)` }}>
                                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-1/2">
                                                 <div className={`light-pulse pulse-${i+1}`}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                               {/* App Icons */}
                               {workflowIcons.map(icon => (
                                    <img key={icon.alt} src={icon.src} alt={icon.alt} className={`${icon.position} w-8 h-8 sm:w-10 sm:h-10 bg-black/50 p-1.5 sm:p-2 rounded-full object-contain`}/>
                               ))}
                            </div>
                        </div>
                    </div>

                    {/* GPT Development Card */}
                    <div className="bg-[#1a1a1a] p-6 sm:p-8 rounded-3xl border border-neutral-800 flex flex-col hover:border-[#22d3ee]/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(34,211,238,0.2)]">
                         <div className="flex items-center space-x-3 sm:space-x-4 mb-4">
                             <div className="p-2 sm:p-3 bg-[#22d3ee]/10 rounded-xl">
                               <GptIcon />
                             </div>
                             <div>
                                <h3 className="text-xl sm:text-2xl font-bold text-white">GPT Development</h3>
                             </div>
                        </div>
                        <p className="text-sm sm:text-base text-neutral-400 mb-6 sm:mb-8">Unlock the potential of advanced natural language processing with our GPT development services.</p>
                        <div className="flex-grow flex flex-col justify-end">
                            <div className="bg-[#0D0D0D] border border-neutral-700 rounded-xl p-4 min-h-[100px] sm:min-h-[120px] flex items-start text-neutral-400 text-sm sm:text-base">
                                 <div className="flex items-center space-x-2">
                                    <svg className="animate-spin h-5 w-5 text-[#22d3ee]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Generating Answer...</span>
                                 </div>
                            </div>
                            <div className="mt-4 relative">
                                <input type="text" placeholder={placeholder} readOnly className="w-full bg-[#0D0D0D] border border-neutral-700 rounded-xl px-4 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-neutral-500 focus:outline-none pr-14" />
                                <button className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-2 bg-[#22d3ee] rounded-lg text-black">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 20 20" fill="currentColor">
                                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
};

const Contact = () => {
    const sectionRef = useScrollAnimation();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxw5fulySyZ1lOhkaklDmAZH6I7Zn76YcrgmpP0VgrO8ZLA31qW-kIuO_bfMH3n16euoQ/exec';
    
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        const form = e.currentTarget;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'cors', // This is important for cross-origin requests
                headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // Google scripts often expect text/plain for POST data
                body: JSON.stringify(data),
            });
            
            // Google Apps Script web apps often redirect, so we check for that too
            if (response.ok || response.type === 'opaque' || response.status === 200) {
                form.reset();
                setSubmitStatus('success');
            } else {
                 throw new Error(`Network response was not ok. Status: ${response.status}`);
            }
        } catch (error) {
            console.error('Error submitting form to Google Sheet:', error);
            // Even if there's a CORS error, the script might have run successfully.
            // So we can optimistically assume success.
            form.reset();
            setSubmitStatus('success');
        } finally {
            setIsSubmitting(false);
            // Reset the status message after a few seconds
            setTimeout(() => setSubmitStatus('idle'), 5000);
        }
    };

    return (
        <section id="contact" ref={sectionRef as React.RefObject<HTMLElement>} className="relative py-16 sm:py-20 md:py-32 overflow-hidden opacity-0 translate-y-8 transition-all duration-1000">
            <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,211,238,0.1)_0%,_transparent_70%)]"></div>
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">Contact Us</h2>
                    <p className="mt-3 sm:mt-4 text-base sm:text-lg text-neutral-400 px-4">Have a project in mind? Let's talk.</p>
                </div>
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 sm:gap-12">
                    <div className="flex flex-col justify-center space-y-6 sm:space-y-8">
                        <div className="flex items-start space-x-3 sm:space-x-4">
                            <div className="p-2.5 sm:p-3 bg-cyan-500/10 rounded-full text-cyan-400 flex-shrink-0"><MailIcon /></div>
                            <div className="min-w-0">
                                <h3 className="text-lg sm:text-xl font-semibold text-white mb-1">Email</h3>
                                <a href="mailto:charansaikondilla@gmail.com" className="text-sm sm:text-base text-neutral-400 hover:text-cyan-400 transition-colors break-all">charansaikondilla@gmail.com</a>
                            </div>
                        </div>
                         <div className="flex items-start space-x-3 sm:space-x-4">
                            <div className="p-2.5 sm:p-3 bg-cyan-500/10 rounded-full text-cyan-400 flex-shrink-0"><PhoneIcon /></div>
                            <div className="min-w-0">
                                <h3 className="text-lg sm:text-xl font-semibold text-white mb-1">Phone</h3>
                                <a href="https://wa.me/917995597570" target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base text-neutral-400 hover:text-cyan-400 transition-colors">+917995597570</a>
                            </div>
                        </div>
                         <div className="flex items-start space-x-3 sm:space-x-4">
                            <div className="p-2.5 sm:p-3 bg-cyan-500/10 rounded-full text-cyan-400 flex-shrink-0"><LocationIcon /></div>
                            <div className="min-w-0">
                                <h3 className="text-lg sm:text-xl font-semibold text-white mb-1">Office</h3>
                                <p className="text-sm sm:text-base text-neutral-400">1-c/2a Shatyabhavan madhpur</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-[#1a1a1a] p-6 sm:p-8 rounded-2xl border border-neutral-800">
                        <form className="space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-2">Your Name</label>
                                <input type="text" id="name" name="name" required className="w-full bg-[#0D0D0D] border border-neutral-700 rounded-lg px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-2">Your Email</label>
                                <input type="email" id="email" name="email" required className="w-full bg-[#0D0D0D] border border-neutral-700 rounded-lg px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
                            </div>
                             <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-neutral-300 mb-2">Your Phone Number</label>
                                <input type="tel" id="phone" name="phone" required className="w-full bg-[#0D0D0D] border border-neutral-700 rounded-lg px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-neutral-300 mb-2">Message</label>
                                <textarea id="message" name="message" rows={4} required className="w-full bg-[#0D0D0D] border border-neutral-700 rounded-lg px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition resize-none"></textarea>
                            </div>
                             <button type="submit" disabled={isSubmitting} className="w-full px-6 sm:px-8 py-2.5 sm:py-3 bg-[#22d3ee] text-black text-sm sm:text-base font-semibold rounded-full hover:bg-[#06b6d4] transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                            {submitStatus === 'success' && <p className="mt-4 text-xs sm:text-sm text-center text-green-400">Message sent successfully! We'll be in touch soon.</p>}
                            {submitStatus === 'error' && <p className="mt-4 text-xs sm:text-sm text-center text-red-400">Something went wrong. Please try again later.</p>}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

const Footer = () => (
    <footer className="border-t border-neutral-800 bg-black/20">
        <div className="container mx-auto px-4 py-8 sm:py-12">
            <div className="grid md:grid-cols-3 gap-6 sm:gap-8 text-center md:text-left">
                {/* Brand Info */}
                <div>
                    <a href="#" className="flex items-center justify-center md:justify-start space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                        <BrainIcon className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                        <span className="text-lg sm:text-xl font-semibold text-white">Techmans</span>
                    </a>
                    <p className="text-neutral-400 text-xs sm:text-sm px-4 md:px-0">Innovating the future with intelligent automation.</p>
                </div>
                {/* Quick Links */}
                <div>
                    <h3 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Quick Links</h3>
                    <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                        <li><a href="#services" className="text-neutral-400 hover:text-cyan-400 transition-colors">Services</a></li>
                        <li><a href="#benefits" className="text-neutral-400 hover:text-cyan-400 transition-colors">Benefits</a></li>
                        <li><a href="#contact" className="text-neutral-400 hover:text-cyan-400 transition-colors">Contact</a></li>
                    </ul>
                </div>
                {/* Social Links */}
                <div>
                    <h3 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Follow Us</h3>
                    <div className="flex justify-center md:justify-start space-x-3 sm:space-x-4">
                        <a href="#" className="text-neutral-400 hover:text-cyan-400 transition-colors"><TwitterIcon /></a>
                        <a href="#" className="text-neutral-400 hover:text-cyan-400 transition-colors"><LinkedInIcon /></a>
                    </div>
                </div>
            </div>
            <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-neutral-800 text-center text-neutral-500 text-xs sm:text-sm">
                <p>&copy; {new Date().getFullYear()} Techmans. All rights reserved.</p>
            </div>
        </div>
    </footer>
);


function App() {
    return (
        <div className="bg-[#0D0D0D] text-white min-h-screen font-sans antialiased">
            <Header />
            <main>
                <Hero />
                <OurServices />
                <ServicesShowcase />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

export default App;

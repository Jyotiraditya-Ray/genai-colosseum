import React from 'react';

const HeroSection = () => {
    // State to hold the cursor position
    const [mousePosition, setMousePosition] = React.useState({ x: 50, y: 50 });

    // Effect to track mouse movement
    React.useEffect(() => {
        const handleMouseMove = (event) => {
            const { clientX, clientY, currentTarget } = event;
            const { left, top, width, height } = currentTarget.getBoundingClientRect();
            const x = ((clientX - left) / width) * 100;
            const y = ((clientY - top) / height) * 100;
            setMousePosition({ x, y });
        };

        const heroElement = document.getElementById('hero-section');
        if (heroElement) {
            heroElement.addEventListener('mousemove', handleMouseMove);
        }

        // Cleanup the event listener on component unmount
        return () => {
            if (heroElement) {
                heroElement.removeEventListener('mousemove', handleMouseMove);
            }
        };
    }, []);

    return (
        <section
            id="hero-section"
            className="relative flex flex-col justify-center items-center h-[870px] px-4 py-12 text-center bg-black overflow-hidden"
        >
            {/* Dynamic Vignette Effect */}
            <div
                className="pointer-events-none absolute inset-0 transition-all duration-300 ease-out"
                aria-hidden="true"
                style={{
                    background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, #7DBF5F44 0%, transparent 50%)`,
                    zIndex: 0,
                }}
            />
            <div className="relative z-10">
                <h1
                    className="text-4xl md:text-6xl font-bold mb-4 tracking-tight text-white drop-shadow-lg"
                    style={{
                        fontFamily: '"Mozilla Headline", Arial, sans-serif',
                        fontWeight: 700, // Bold for headline
                    }}
                >
                    Effortless Integration. Limitless Innovation.
                </h1>
                <p
                    className="text-lg md:text-xl max-w-2xl mx-auto text-white/90"
                    style={{
                        fontFamily: '"Mozilla Headline", Arial, sans-serif',
                        fontWeight: 400, // Regular for paragraph
                    }}
                >
                    Forget dependency nightmares. One package to install, a universe of solutions to explore.
                </p>
            </div>
        </section>
    );
};

export default HeroSection;

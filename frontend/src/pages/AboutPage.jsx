import { LightbulbIcon, ZapIcon, UsersIcon } from 'lucide-react';

const AboutPage = () => {
    return (
        <div 
            className="min-h-screen bg-black text-white p-8 pt-24" 
            style={{ fontFamily: '"Share Tech Mono", monospace' }}
        >
            <div className="max-w-4xl mx-auto pt-16">
                {/* Header Section */}
                <section className="text-center mb-16">
                    <h1 
                        className="text-5xl font-bold text-white mb-4" 
                        style={{ fontFamily: '"Mozilla Headline", sans-serif' }}
                    >
                        About GenAI Colosseum
                    </h1>
                    <p className="text-lg text-gray-400">
                        Simplifying Innovation, One Project at a Time.
                    </p>
                </section>

                {/* Main Content Grid */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* The Problem Section */}
                    <div className="bg-gray-900 border border-gray-800 p-8 rounded-xl shadow-lg">
                        <div className="flex items-center mb-4">
                            <ZapIcon className="w-8 h-8 text-red-500 mr-4" />
                            <h2 
                                className="text-3xl font-bold text-red-400" 
                                style={{ fontFamily: '"Mozilla Headline", sans-serif' }}
                            >
                                The Old Way is Broken
                            </h2>
                        </div>
                        <p className="text-gray-300 leading-relaxed">
                            Remember the frustration? Hours, sometimes days, lost in a maze of dependencies and boilerplate code just to get a simple chatbot running. The initial spark of an idea would often get extinguished by the tedious reality of setup. For students learning the ropes and vibe coders just wanting to build something cool, this barrier was a creativity killer.
                        </p>
                    </div>

                    {/* The Solution Section */}
                    <div className="bg-gray-900 border border-gray-800 p-8 rounded-xl shadow-lg">
                        <div className="flex items-center mb-4">
                            <LightbulbIcon className="w-8 h-8 text-[#7DBF5F] mr-4" />
                            <h2 
                                className="text-3xl font-bold text-[#7DBF5F]" 
                                style={{ fontFamily: '"Mozilla Headline", sans-serif' }}
                            >
                                Our Plug-and-Play Solution
                            </h2>
                        </div>
                        <p className="text-gray-300 leading-relaxed">
                            GenAI Colosseum was born from that frustration. We believe that your focus should be on your idea, not on the plumbing. We provide a "plug-and-play" service with ready-to-use templates and models. No more dependency hell. No more endless configuration. Just choose a solution, install it, and start innovating.
                        </p>
                    </div>
                </div>

                {/* Target Audience Section */}
                <section className="mt-16 text-center bg-gray-900/50 border border-gray-800 p-8 rounded-xl">
                    <div className="flex justify-center items-center mb-4">
                        <UsersIcon className="w-10 h-10 text-white mr-4" />
                        <h2 
                            className="text-4xl font-bold text-white" 
                            style={{ fontFamily: '"Mozilla Headline", sans-serif' }}
                        >
                            Built for You
                        </h2>
                    </div>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        Whether you're a student trying to ace a project or a vibe coder bringing a weekend idea to life, our platform is your creative launchpad. We handle the boring stuff so you can get back to what matters: building, learning, and creating.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default AboutPage;
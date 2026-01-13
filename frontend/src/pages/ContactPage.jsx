import { MailIcon, PhoneIcon, MessageSquareIcon } from 'lucide-react';

const contactDetails = [
    {
        name: "Raunak Mishra",
        email: "raunakm725@gmail.com",
        phone: "+916291298799",
    },
    {
        name: "Aritra Mukhopadhyay",
        email: "mukhopadhyayaritra7@gmail.com",
        phone: "+919475884487",
    },
    {
        name: "Jyotiraditya Ray",
        email: "jyotiraditya0702@gmail.com",
        phone: "+918017329325",
    },
];

const ContactPage = () => {
    return (
        <div 
            className="min-h-screen bg-black text-white p-8 pt-24" 
            style={{ fontFamily: '"Share Tech Mono", monospace' }}
        >
            <div className="max-w-7xl mx-auto pt-16">
                {/* Header Section */}
                <section className="text-center mb-16">
                    <h1 
                        className="text-5xl font-bold text-white mb-4" 
                        style={{ fontFamily: '"Mozilla Headline", sans-serif' }}
                    >
                        Get in Touch
                    </h1>
                    <p className="text-lg text-gray-400">
                        We're here to help. Reach out to us through any of the channels below.
                    </p>
                </section>

                {/* Contact Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {contactDetails.map((contact) => (
                        <div 
                            key={contact.email}
                            className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center flex flex-col items-center transition-all duration-300 hover:border-[#7DBF5F] hover:shadow-2xl hover:shadow-[#7DBF5F]/20"
                        >
                            <div className="bg-[#7DBF5F] text-black rounded-full w-20 h-20 flex items-center justify-center mb-4 text-4xl font-bold" style={{ fontFamily: '"Mozilla Headline", sans-serif' }}>
                                {contact.name[0]}
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: '"Mozilla Headline", sans-serif' }}>
                                {contact.name}
                            </h2>
                            
                            {/* Email Link */}
                            <a 
                                href={`mailto:${contact.email}`}
                                className="flex items-center justify-center w-full py-3 px-4 bg-gray-800 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors mb-3"
                            >
                                <MailIcon className="w-5 h-5 mr-3 text-[#7DBF5F]" />
                                {contact.email}
                            </a>

                            {/* Phone Link */}
                            <a 
                                href={`tel:${contact.phone}`}
                                className="flex items-center justify-center w-full py-3 px-4 bg-gray-800 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors mb-3"
                            >
                                <PhoneIcon className="w-5 h-5 mr-3 text-[#7DBF5F]" />
                                {contact.phone}
                            </a>

                            {/* WhatsApp Link */}
                            <a 
                                href={`https://wa.me/${contact.phone.replace(/\s+/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center w-full py-3 px-4 bg-green-600/20 rounded-lg text-green-400 hover:bg-green-600 hover:text-black transition-colors font-bold"
                            >
                                <MessageSquareIcon className="w-5 h-5 mr-3" />
                                Chat on WhatsApp
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
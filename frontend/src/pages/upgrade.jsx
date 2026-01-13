import { useRef, useState } from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import toast from 'react-hot-toast';

const plans = [
    {
        name: "Personal",
        price: "$9",
        pricePeriod: "/mo",
        features: [
            "1 User",
            "Basic Support",
            "10 Premium Projects/month",
            "Community Access",
        ],
    },
    {
        name: "Community",
        price: "$29",
        pricePeriod: "/mo",
        features: [
            "Up to 20 Users",
            "Priority Support",
            "Unlimited Projects",
            "Team Collaboration",
        ],
    },
    {
        name: "Enterprise",
        price: "$99",
        pricePeriod: "/mo",
        features: [
            "Unlimited Users",
            "24/7 Dedicated Support",
            "Custom Integrations",
            "Advanced Analytics",
        ],
    },
];

function Upgrade() {
    const [user] = useState(JSON.parse(localStorage.getItem("profile"))); // Get user data
    const [focusIdx, setFocusIdx] = useState(1);
    const [showPayment, setShowPayment] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [subscribed, setSubscribed] = useState(false);
    const carouselRef = useRef(null);

    const handleWheel = (e) => {
        if (showPayment || subscribed) return;
        e.preventDefault();
        if (e.deltaY > 0) {
            setFocusIdx((prev) => (prev + 1) % plans.length);
        } else {
            setFocusIdx((prev) => (prev - 1 + plans.length) % plans.length);
        }
    };

    const handleBuyNow = (idx) => {
        setSelectedPlan(plans[idx]);
        setShowPayment(true);
    };

    const handlePayNow = async () => {
        const email = user?.result?.email; // Get email from logged-in user state

        if (!email) {
            toast.error("Could not find user email. Please log in again.");
            return;
        }

        try {
            // This fetch call is a placeholder for your actual backend endpoint
            const res = await fetch("http://localhost:8000/generate_token_for_email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            });

            const data = await res.json();
            if (data.ok) {
                toast.success(`Token sent to ${email}`);
                setShowPayment(false);
                setSubscribed(true);
            } else {
                toast.error(data.message || "Failed to generate token");
            }
        } catch (err) {
            console.error(err);
            toast.error("Server error. Could not process payment.");
        }
    };

    const getCardStyle = (idx) => {
        const offset = idx - focusIdx;
        const angle = (offset * 35);
        const isFocused = idx === focusIdx;

        return {
            transform: `rotateY(${angle}deg) translateZ(350px)`,
            zIndex: isFocused ? 2 : 1,
            opacity: isFocused ? 1 : 0.5,
            filter: isFocused ? "none" : "blur(2px)",
            transition: "transform 0.6s cubic-bezier(.25,1,.5,1), filter 0.4s, opacity 0.4s",
            cursor: isFocused ? "default" : "pointer",
        };
    };

    return (
        <div 
            className="min-h-screen bg-black text-white flex flex-col items-center justify-center pt-50 pb-40 p-8 overflow-hidden"
            style={{ fontFamily: '"Mozilla Headline", sans-serif' }}
        >
            {!subscribed ? (
                <>
                    <h1 className="text-5xl font-bold mb-4 text-white tracking-wide">Choose Your Plan</h1>
                    <p className="text-gray-400 mb-16" style={{ fontFamily: '"Share Tech Mono", monospace' }}>
                        Scroll with your mouse wheel to navigate or click on the banner.
                    </p>
                    
                    <div
                        className="relative flex items-center justify-center w-full h-[450px]"
                        style={{ perspective: "1500px" }}
                        ref={carouselRef}
                        tabIndex={0}
                        onWheel={handleWheel}
                    >
                        {plans.map((plan, idx) => (
                            <div
                                key={plan.name}
                                className={`absolute w-[340px] h-[420px] bg-gray-900 border border-gray-800 rounded-2xl p-8 flex flex-col items-center transform-style-3d ${focusIdx === idx ? 'border-2 border-[#7DBF5F]' : ''}`}
                                style={getCardStyle(idx)}
                                onClick={() => idx !== focusIdx && setFocusIdx(idx)}
                            >
                                <h2 className="text-3xl font-bold text-white">{plan.name}</h2>
                                <div className="my-4">
                                    <span className="text-5xl font-bold text-[#7DBF5F]">{plan.price}</span>
                                    <span className="text-gray-400">{plan.pricePeriod}</span>
                                </div>
                                <ul className="w-full space-y-3 mb-6">
                                    {plan.features.map((f) => (
                                        <li key={f} className="flex items-center text-gray-300">
                                            <CheckCircleIcon className="w-5 h-5 text-[#7DBF5F] mr-3" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    className="mt-auto w-full py-3 bg-[#7DBF5F] text-black rounded-lg font-bold text-lg shadow-lg hover:bg-green-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleBuyNow(idx);
                                    }}
                                    disabled={showPayment || focusIdx !== idx}
                                >
                                    Buy Now
                                </button>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="text-center max-w-xl">
                    <h2 className="text-4xl font-bold text-[#7DBF5F] mb-4">🎉 Congratulations!</h2>
                    <p className="text-gray-300 mb-6">Check your email for the premium activation token.</p>
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-left space-y-3">
                        <h3 className="text-xl font-semibold">Next Steps:</h3>
                        <ul className="list-disc pl-6 space-y-2 text-gray-300">
                            <li>Copy the token you received in your email</li>
                            <li>Open your terminal</li>
                            <li>Run <code className="bg-gray-800 px-2 py-1 rounded">genai-premium activate &lt;TOKEN&gt;</code></li>
                            <li>After activation, use <code className="bg-gray-800 px-2 py-1 rounded">genai-premium list</code> and <code className="bg-gray-800 px-2 py-1 rounded">genai-premium install &lt;template&gt;</code></li>
                        </ul>
                    </div>
                </div>
            )}

            {showPayment && selectedPlan && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-md w-full text-center relative">
                        <h2 className="text-2xl font-bold mb-2">Pay for {selectedPlan.name} Plan</h2>
                        <p className="text-gray-400 mb-6">Scan the QR code with your payment app</p>
                        <div className="flex justify-center items-center gap-6">
                            <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=genspark@upi&pn=Genspark&am=${selectedPlan.price.replace('$', '')}`}
                                alt="QR Code"
                                className="rounded-lg border-2 border-gray-700"
                            />
                            <div className="text-left text-gray-300 space-y-2">
                                <p><strong>Account:</strong> GenAI Colosseum</p>
                                <p><strong>UPI ID:</strong> genspark@upi</p>
                                <p><strong>Amount:</strong> {selectedPlan.price}</p>
                            </div>
                        </div>
                        <div className="mt-8 flex gap-4">
                            <button onClick={() => setShowPayment(false)} className="w-full py-2 border border-gray-700 rounded-lg hover:bg-gray-800 transition">Cancel</button>
                            <button onClick={handlePayNow} className="w-full py-2 bg-[#7DBF5F] text-black font-bold rounded-lg hover:bg-green-500 transition">Confirm Payment</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Upgrade;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Avatar,
    Menu,
    MenuItem,
    Typography,
    IconButton,
    Box,
    Modal,
    Button,
    Tooltip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LogoutIcon from "@mui/icons-material/Logout";
import CrownIcon from "@mui/icons-material/EmojiEvents";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CloseIcon from "@mui/icons-material/Close";

// --- ICONS ---
const OpenSourceIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24" className="text-green-500">
        <circle
            cx="12"
            cy="12"
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
        />
        <circle cx="12" cy="12" r="4" fill="currentColor" />
    </svg>
);

// --- DUMMY DATA ---
const projects = [
    { id: 1, name: "AI Chatbot Assistant", uploader: "Alice", description: "A conversational AI template with memory and context management for building intelligent chatbots.", type: "open-source", install: "genai-colosseum install chatbot", run: "python app.py" },
    { id: 2, name: "Code Generation Engine", uploader: "Bob", description: "Premium template to build a tool that generates code in multiple languages from natural language prompts.", type: "premium", install: "genai-colosseum install code_gen", run: "python main.py --prompt 'create a login form'" },
    { id: 3, name: "RAG Pipeline", uploader: "Charlie", description: "An open-source Retrieval-Augmented Generation pipeline for querying your own documents.", type: "open-source", install: "genai-colosseum install rag_pipeline", run: "python ingest_and_query.py" },
    { id: 4, name: "Real-time Audio Transcriber", uploader: "Diana", description: "High-accuracy, low-latency audio transcription service. Ideal for meetings, interviews, and live events.", type: "premium", install: "genai-colosseum install transcriber", run: "python transcribe_stream.py" },
    { id: 5, name: "Sentiment Analysis API", uploader: "Ethan", description: "A simple yet powerful API for analyzing the sentiment of text, perfect for social media monitoring.", type: "open-source", install: "genai-colosseum install sentiment_api", run: "uvicorn api:app --reload" },
    { id: 6, name: "Multi-Agent Financial Analyst", uploader: "Fiona", description: "An advanced system of AI agents that collaborate to analyze market data, generate reports, and predict trends.", type: "premium", install: "genai-colosseum install multi_agent_finance", run: "python run_analysis.py --stocks AAPL,GOOGL" },
    { id: 7, name: "AI-Powered Blog Writer", uploader: "George", description: "Generate high-quality blog posts from a simple outline. Includes SEO optimization features.", type: "open-source", install: "genai-colosseum install blog_writer", run: "python generate.py --topic 'AI in 2025'" },
    { id: 8, name: "Advanced Voice Cloning Kit", uploader: "Heidi", description: "A premium toolkit for creating highly realistic voice clones from just a few seconds of audio.", type: "premium", install: "genai-colosseum install voice_clone_kit", run: "python clone.py --audio sample.wav" },
];
const contributors = [
    { rank: 1, name: "Charlie", top: true }, { rank: 2, name: "Diana", top: true }, { rank: 3, name: "Ethan", top: true },
    { rank: 4, name: "Fiona" }, { rank: 5, name: "George" }, { rank: 6, name: "Hannah" }, { rank: 7, name: "Ian" },
    { rank: 8, name: "Jasmine" }, { rank: 9, name: "Kyle" }, { rank: 10, name: "Laura" }, { rank: 11, name: "Mason" },
    { rank: 12, name: "Nora" }, { rank: 13, name: "Oscar" }, { rank: 14, name: "Penny" }, { rank: 15, name: "Quinn" },
    { rank: 16, name: "Rachel" }, { rank: 17, name: "Sam" }, { rank: 18, name: "Tina" }, { rank: 19, name: "Uma" },
    { rank: 20, name: "Victor" },
];

function UserDashboard() {
    const navigate = useNavigate(); // 2. Initialize the hook
    const [user] = useState(JSON.parse(localStorage.getItem("profile")));
    const [anchorEl, setAnchorEl] = useState(null);
    const [search, setSearch] = useState("");
    const [selectedProject, setSelectedProject] = useState(null);
    const [premiumModal, setPremiumModal] = useState(false);
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    const handleAvatarClick = (event) => setAnchorEl(event.currentTarget);
    const handleMenuClose = () => setAnchorEl(null);
    const handleCardClick = (project) => {
        if (project.type === "premium") setPremiumModal(true);
        else setSelectedProject(project);
    };
    const handleCloseModal = () => setSelectedProject(null);
    const handleClosePremiumModal = () => setPremiumModal(false);
    const copyToClipboard = (text) => navigator.clipboard.writeText(text);

    const filteredProjects = projects.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    const truncate = (str, n) => (str.length > n ? str.slice(0, n) + "..." : str);
    const firstName = user?.result?.name.split(" ")[0];

    const modalStyle = { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 450, bgcolor: "#111111", border: "1px solid #333", boxShadow: 24, p: 4, borderRadius: "12px", color: "white" };

    const goToUpgrade = () => {
        navigate("/upgrade"); // 3. Use the navigate function
    };

    return (
        <div className="min-h-screen bg-black text-white p-8" style={{ fontFamily: '"Share Tech Mono", monospace' }}>
            {/* Top bar */}
            <header className="flex justify-end items-center mb-10">
                <Tooltip title={user?.result?.name}>
                    <IconButton onClick={handleAvatarClick}>
                        <Avatar sx={{ bgcolor: "#7DBF5F", color: "black", fontWeight: "bold" }}>
                            {firstName ? firstName[0].toUpperCase() : "?"}
                        </Avatar>
                    </IconButton>
                </Tooltip>
                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                    <MenuItem onClick={handleMenuClose}>
                        <LogoutIcon fontSize="small" className="mr-2" /> Log Out
                    </MenuItem>
                </Menu>
            </header>

            {/* Welcome Tagline */}
            <section className="font-mono text-center mb-12">
                <Typography variant="h4" component="h1" className="font-bold text-white">
                    {firstName}! Welcome to GenAI Colosseum
                </Typography>
                <Typography variant="subtitle1" className="text-gray-400 mt-2">
                    Your go-to innovative solution
                </Typography>
            </section>

            {/* Search and Contributors Section */}
            <section className="flex justify-between items-center mb-12 gap-8">
                <div className="relative w-full max-w-xl group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-green-400 rounded-lg blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><SearchIcon /></span>
                        <input type="text" className="pl-12 pr-4 py-3 w-full rounded-lg border border-gray-700 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-[#7DBF5F] transition" placeholder="Search for projects..." value={search} onChange={(e) => setSearch(e.target.value)} />
                    </div>
                </div>
                <button onClick={() => setIsPanelOpen(true)} className="px-6 py-2.5 border border-[#7DBF5F] text-[#7DBF5F] rounded-lg font-semibold hover:bg-[#7DBF5F] hover:text-black transition-colors duration-300 whitespace-nowrap">
                    Contributors
                </button>
            </section>

            {/* Projects grid */}
            <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProjects.map((project) => (
                    <div key={project.id} className={`relative overflow-hidden bg-gray-900/80 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:bg-gray-800/50 hover:backdrop-blur-sm ${project.type === "premium" ? "border border-yellow-500/30 hover:shadow-yellow-400/20" : "border border-gray-800 hover:shadow-[#7DBF5F]/20"}`} onClick={() => handleCardClick(project)}>
                        <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
                        <div className="relative z-10">
                            <div className="absolute top-4 right-4">
                                {project.type === "open-source" ? (<OpenSourceIcon />) : (<Tooltip title="Premium Project"><CrownIcon sx={{ color: "gold", fontSize: 28 }} /></Tooltip>)}
                            </div>
                            <div className="p-6">
                                <Typography variant="h6" className="font-bold mb-1 truncate group-hover:text-[#7DBF5F] transition-colors">{project.name}</Typography>
                                <Typography variant="caption" className="text-gray-500 mb-3 block">Uploaded by {project.uploader}</Typography>
                                <Typography variant="body2" className="text-gray-400">{truncate(project.description, 80)}</Typography>
                            </div>
                        </div>
                    </div>
                ))}
            </main>

            {/* --- MODALS AND PANELS --- */}
            <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isPanelOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                <div className="absolute inset-0 bg-black/60" onClick={() => setIsPanelOpen(false)}></div>
                <div className={`absolute top-0 right-0 h-full w-80 bg-black shadow-lg transform transition-transform duration-300 ease-in-out border-l border-gray-800 ${isPanelOpen ? "translate-x-0" : "translate-x-full"}`}>
                    <div className="flex justify-between items-center p-4 border-b border-gray-800">
                        <Typography variant="h6" className="font-bold">Leading Contributors</Typography>
                        <IconButton onClick={() => setIsPanelOpen(false)}><CloseIcon sx={{ color: "white" }} /></IconButton>
                    </div>
                    <ul className="p-4 space-y-3 overflow-y-auto h-[calc(100%-65px)]">
                        {contributors.map((c) => (
                            <li key={c.rank} className={`flex items-center p-2 rounded-lg ${c.top ? "bg-gray-800" : ""}`}>
                                <span className={`mr-4 font-bold ${c.top ? "text-[#7DBF5F]" : "text-gray-500"}`}>{c.rank}</span>
                                <Avatar sx={{ width: 32, height: 32, bgcolor: c.top ? "#7DBF5F" : "#4a5568", color: "black", fontSize: "1rem", fontWeight: "bold" }}>{c.name[0]}</Avatar>
                                <span className="ml-4 text-white">{c.name}</span>
                                {c.top && (<CrownIcon sx={{ color: "gold", marginLeft: "auto", fontSize: 20 }} />)}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <Modal open={!!selectedProject} onClose={handleCloseModal}>
                <Box sx={modalStyle}>
                    {selectedProject && (
                        <>
                            <div className="flex justify-between items-start mb-2">
                                <Typography variant="h5" className="font-bold">{selectedProject.name}</Typography>
                                {selectedProject.type === "open-source" ? (<OpenSourceIcon />) : (<CrownIcon sx={{ color: "gold", fontSize: 28 }} />)}
                            </div>
                            <Typography variant="caption" className="text-gray-500 mb-4 block">Uploaded by {selectedProject.uploader}</Typography>
                            <Typography className="mb-6 text-gray-300">{selectedProject.description}</Typography>
                            <div className="space-y-4">
                                <div>
                                    <Typography className="font-semibold text-sm mb-1 text-gray-400">Install:</Typography>
                                    <div className="flex items-center bg-gray-800 rounded px-3 py-2">
                                        <code className="font-mono text-sm text-gray-300 flex-grow">{selectedProject.install}</code>
                                        <IconButton size="small" onClick={() => copyToClipboard(selectedProject.install)}><ContentCopyIcon sx={{ color: "gray" }} /></IconButton>
                                    </div>
                                </div>
                                <div>
                                    <Typography className="font-semibold text-sm mb-1 text-gray-400">Run:</Typography>
                                    <div className="flex items-center bg-gray-800 rounded px-3 py-2">
                                        <code className="font-mono text-sm text-gray-300 flex-grow">{selectedProject.run}</code>
                                        <IconButton size="small" onClick={() => copyToClipboard(selectedProject.run)}><ContentCopyIcon sx={{ color: "gray" }} /></IconButton>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-6 text-right">
                                <Button onClick={handleCloseModal} sx={{ color: "white", borderColor: "gray", "&:hover": { borderColor: "white" } }} variant="outlined">Close</Button>
                            </div>
                        </>
                    )}
                </Box>
            </Modal>

            <Modal open={premiumModal} onClose={handleClosePremiumModal}>
                <Box sx={modalStyle}>
                    <div className="text-center">
                        <CrownIcon sx={{ color: "gold", fontSize: 48, marginBottom: 2 }} />
                        <Typography variant="h5" className="font-bold mb-3">Go Premium with GenAI Colosseum</Typography>
                        <Typography className="mb-6 text-gray-300">This is a premium project. Upgrade to access this model and many more!</Typography>
                        <div className="flex justify-center gap-4">
                            <Button onClick={handleClosePremiumModal} sx={{ color: "white", borderColor: "gray", "&:hover": { borderColor: "white" } }} variant="outlined">Close</Button>
                            <Button onClick={goToUpgrade} sx={{ bgcolor: "#7DBF5F", color: "black", "&:hover": { bgcolor: "#69a84f" } }} variant="contained">Upgrade Now</Button>
                        </div>
                    </div>
                </Box>
            </Modal>
        </div>
    );
}

export default UserDashboard;
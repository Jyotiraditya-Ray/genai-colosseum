import { useState } from "react";
import { useNavigate } from "react-router-dom";

// You can move this data to a separate file if it gets large
const sections = {
  "User's Guide": [
    { key: "install-package", label: "Install Package", content: "install-package" },
    { key: "setup", label: "Setup", content: "setup" },
    { key: "download-templates", label: "Download Templates", content: "download-templates" },
  ],
  "Developer's Guide": [
    { key: "how-to-contribute", label: "How to Contribute", content: "how-to-contribute" },
  ],
  "GenAI-Colosseum Premium": [
    { key: "install-premium-package", label: "Install Premium Package", content: "install-premium-package" },
    { key: "authenticate", label: "Authenticate", content: "authenticate" },
    { key: "install-premium-templates", label: "Install Premium Templates", content: "install-premium-templates" },
  ],
};

// Copy button component
const CopyButton = ({ text, className = "" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
        copied 
          ? 'bg-green-600 text-white' 
          : 'bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white'
      } ${className}`}
      title={copied ? "Copied!" : "Copy to clipboard"}
    >
      {copied ? (
        <span className="flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Copied
        </span>
      ) : (
        <span className="flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Copy
        </span>
      )}
    </button>
  );
};

// Terminal code block component
const TerminalBlock = ({ command, className = "" }) => (
  <div className={`bg-gray-900 border border-gray-700 rounded-lg p-6 ${className}`}>
    <>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
          <span className="text-gray-400 text-sm ml-2">Terminal</span>
        </div>
        <CopyButton text={command} />
      </div>
      <div className="bg-black rounded-md p-4">
        <code className="text-green-400 text-lg">
          {command}
        </code>
      </div>
    </>
  </div>
);

// Content components for each section
const ContentComponents = {
  "install-package": () => (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Install Package</h1>
        <p className="text-xl text-gray-300 leading-relaxed">
          Get started with GenAI Colosseum by installing the package using pip.
        </p>
      </div>
      
      <TerminalBlock command="pip install genai-colosseum" />
      
      <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-3">What this does:</h3>
        <ul className="text-gray-300 space-y-2">
          <li>• Installs the GenAI Colosseum package and all dependencies</li>
          <li>• Makes the <code className="bg-gray-700 px-2 py-1 rounded text-green-400">genai-colosseum</code> command available globally</li>
          <li>• Sets up the basic project structure</li>
        </ul>
      </div>
    </div>
  ),
  
  "setup": () => (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Setup</h1>
        <p className="text-xl text-gray-300 leading-relaxed">
          Navigate to the GenAI Colosseum directory and explore available projects.
        </p>
      </div>
      
      <div className="space-y-6">
        <TerminalBlock command="cd genai-colosseum" />
        <TerminalBlock command="genai-colosseum list" />
      </div>
      
      <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-3">Setup Steps:</h3>
        <ol className="text-gray-300 space-y-3 list-decimal list-inside">
          <li><strong>Navigate:</strong> Change to the GenAI Colosseum directory</li>
          <li><strong>Explore:</strong> List all available projects and templates</li>
          <li><strong>Choose:</strong> Select the project you want to work with</li>
        </ol>
      </div>
    </div>
  ),
  
  "download-templates": () => (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Download Templates</h1>
        <p className="text-xl text-gray-300 leading-relaxed">
          Install and download specific projects from the GenAI Colosseum collection.
        </p>
      </div>
      
      <TerminalBlock command="genai-colosseum install <project-name>" />
      
      <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-3">Example Usage:</h3>
        <div className="space-y-3">
          <div className="bg-gray-700 rounded-md p-3 flex items-center justify-between">
            <code className="text-green-400">genai-colosseum install chatbot</code>
            <CopyButton text="genai-colosseum install chatbot" />
          </div>
          <div className="bg-gray-700 rounded-md p-3 flex items-center justify-between">
            <code className="text-green-400">genai-colosseum install rag_pipeline</code>
            <CopyButton text="genai-colosseum install rag_pipeline" />
          </div>
        </div>
      </div>
      
      <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-3">What happens:</h3>
        <ul className="text-gray-300 space-y-2">
          <li>• Downloads the selected project template</li>
          <li>• Sets up the project structure and dependencies</li>
          <li>• Creates a new directory with your project</li>
          <li>• Installs all required packages automatically</li>
        </ul>
      </div>
    </div>
  ),
  
  "how-to-contribute": () => (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">How to Contribute</h1>
        <p className="text-xl text-gray-300 leading-relaxed">
          We're excited to have you join the GenAI Colosseum community! We welcome contributions from developers of all skill levels to help grow our collection of project templates.
        </p>
      </div>

      <div className="bg-gradient-to-r from-green-900/30 to-blue-900/30 border border-green-600/50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-3">💰 Earn From Your Contributions</h3>
        <div className="space-y-3 text-gray-300">
          <p>• <strong className="text-white">Basic Projects:</strong> Added as a community contribution with full credit to you.</p>
          <p>• <strong className="text-green-400">Great Projects:</strong> Earn revenue whenever users purchase your high-quality template.</p>
          <p>• <strong className="text-purple-400">Exceptional Projects:</strong> Get featured in our premium collection and benefit from an expedited review process of 3-4 days.</p>
        </div>
      </div>

      <div className="bg-gray-800 border border-orange-600/50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4">📋 Required Files for Acceptance</h3>
        <p className="text-gray-300 mb-4">To ensure quality and consistency, every project submission must include these standard files in a single folder:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-700 rounded-md p-4">
            <h4 className="text-lg font-medium text-orange-400 mb-2">README.md</h4>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• Clear project description & features</li>
              <li>• Setup and usage instructions</li>
            </ul>
          </div>
          <div className="bg-gray-700 rounded-md p-4">
            <h4 className="text-lg font-medium text-orange-400 mb-2">requirements.txt</h4>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• All Python dependencies</li>
              <li>• Pinned versions for reproducibility</li>
            </ul>
          </div>
          <div className="bg-gray-700 rounded-md p-4">
            <h4 className="text-lg font-medium text-orange-400 mb-2">.env.example</h4>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• Template for all environment variables</li>
              <li>• e.g., OPENAI_API_KEY="YOUR_API_KEY_HERE"</li>
            </ul>
          </div>
          <div className="bg-gray-700 rounded-md p-4">
            <h4 className="text-lg font-medium text-orange-400 mb-2">tests/</h4>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• Unit and integration tests</li>
              <li>• Minimum 80% code coverage</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4">How to Submit Your Project</h3>
        <div className="space-y-4">
          <div className="bg-gray-700 rounded-md p-4">
            <h4 className="text-lg font-medium text-white mb-2">1. Prepare Your Project Folder</h4>
            <p className="text-gray-300 mb-3">Place all your code, tests, and required files into a single folder. For easy uploading, we recommend compressing it into a .zip file.</p>
            <TerminalBlock command="zip -r your-project-name.zip your-project-folder/" />
          </div>
          <div className="bg-gray-700 rounded-md p-4">
            <h4 className="text-lg font-medium text-white mb-2">2. Upload Your Folder</h4>
            <p className="text-gray-300 mb-3">Click on the green <strong className="text-green-400">"Contribute"</strong> button in the main navigation bar. This will take you to the submission page where you can upload your project folder or .zip file.</p>
            <img src="https://storage.googleapis.com/maker-studio-temp-images/user-uploads/image_d45b8d.png" alt="Contribute button in the navbar" className="rounded-lg border border-gray-600 mt-3" />
          </div>
          <div className="bg-gray-700 rounded-md p-4">
            <h4 className="text-lg font-medium text-white mb-2">3. Await Review</h4>
            <p className="text-gray-300">That's it! Our team will review your submission. You can expect to hear back from us with feedback or a confirmation of acceptance within 3-4 working days.</p>
          </div>
        </div>
      </div>
      
      <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-3">Contribution Guidelines</h3>
        <ul className="text-gray-300 space-y-2 list-disc list-inside">
          <li><strong>Code Style:</strong> Please follow PEP 8 standards and format your code with Black.</li>
          <li><strong>Documentation:</strong> Your README.md should be clear and provide easy-to-follow instructions.</li>
          <li><strong>Testing:</strong> All submissions must include a tests/ directory with meaningful tests.</li>
          <li><strong>Originality:</strong> Please ensure your work is your own and does not violate any licenses.</li>
        </ul>
      </div>
      
      <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-3">Help & Support</h3>
        <div className="space-y-3 text-gray-300">
          <p>• Join our Discord community for discussions with other developers.</p>
          <p>• Check the GitHub Issues for known problems or to report a new one.</p>
          <p>• Feel free to reach out to the maintainers if you need guidance.</p>
        </div>
      </div>
    </div>
  ),
  "install-premium-package": function InstallPremiumPackage() {
    const navigate = useNavigate();
    const handleUpgradeClick = () => {
      navigate('/upgrade');
    };

    return (
        <div className="space-y-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">Activating GenAI Colosseum Premium</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Unlock the full potential of GenAI Colosseum with premium access to our most advanced and powerful project templates. Follow these steps to activate your plan.
            </p>
          </div>

          <div className="bg-gray-800 border border-gray-600 rounded-lg p-6 space-y-8">
            
            <div>
              <h3 className="text-2xl font-semibold text-white mb-3">Step 1: Upgrade Your Plan & Get Your Token</h3>
              <p className="text-gray-300 mb-4">First, upgrade to a premium plan via our payment portal. After payment, you will be issued a unique activation token.</p>
              <button onClick={handleUpgradeClick} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200">
                Upgrade to Premium Now
              </button>
              <div className="bg-yellow-900/30 border border-yellow-600/50 rounded-lg p-4 mt-4 text-yellow-300">
                <strong>Important:</strong> Copy and save your activation token. You will need it in a moment to unlock the premium features.
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white mb-3">Step 2: Install the Core Package</h3>
              <p className="text-gray-300 mb-4">If you haven't already, ensure you have the latest version of the genai-colosseum package installed.</p>
              <TerminalBlock command="pip install --upgrade genai_colosseum_premium" />
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white mb-3">Step 3: Activate Your Premium Access</h3>
              <p className="text-gray-300 mb-4">Run the activate command in your terminal, replacing <code>&lt;YOUR_TOKEN&gt;</code> with the unique token you received after upgrading.</p>
              <TerminalBlock command="genai-premium activate <YOUR_TOKEN>" />
              <div className="bg-blue-900/30 border border-blue-600/50 rounded-lg p-4 mt-4 text-blue-300">
                This command validates your token with our servers and permanently unlocks all premium templates on your machine.
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-white mb-3">Step 4: Verify and Explore Premium Templates</h3>
              <p className="text-gray-300 mb-4">Run the list command again. You will now see the exclusive premium templates available for you to install.</p>
              <TerminalBlock command="genai-premium list" />
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 mt-4">
                  <p className="text-gray-400 text-sm mb-2">Example Output:</p>
                  <pre className="text-green-400 text-base whitespace-pre-wrap font-mono">
{`Available Templates:
- chatbot
- rag_pipeline
- code_gen [PREMIUM] ✨
- transcriber [PREMIUM] ✨`}
                  </pre>
              </div>
            </div>
          </div>
        </div>
    );
  },
  
  "authenticate": () => (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Authenticate with Your Token</h1>
        <p className="text-xl text-gray-300 leading-relaxed">
          Once you have your premium token, you must activate it via the command line to unlock exclusive templates. This is a one-time process.
        </p>
      </div>

      <TerminalBlock command="genai-premium activate <YOUR_TOKEN>" />

      <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-3">How It Works</h3>
        <ul className="text-gray-300 space-y-2 list-disc list-inside">
          <li>Replace <code>&lt;YOUR_TOKEN&gt;</code> with the actual token you received after purchasing a premium plan.</li>
          <li>The command contacts our servers to validate your token.</li>
          <li>Upon successful validation, a local flag is set to grant you permanent access to all premium content.</li>
        </ul>
      </div>

      <div className="bg-yellow-900/30 border border-yellow-600/50 rounded-lg p-4 text-yellow-300">
        <strong>Troubleshooting:</strong> If you see an "Invalid Token" error, please double-check that you have copied the token correctly. If the issue persists, contact support with your purchase details.
      </div>
    </div>
  ),
  
  "install-premium-templates": () => (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Install Premium Templates</h1>
        <p className="text-xl text-gray-300 leading-relaxed">
          Once your premium plan is active, you can list and install exclusive templates just like the free ones.
        </p>
      </div>
      
      <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-3">1. List All Available Templates</h3>
        <p className="text-gray-300 mb-4">Run the list command to see the full catalog, including the newly unlocked premium templates marked with a ✨.</p>
        <TerminalBlock command="genai-premium list" />
      </div>

      <div className="bg-gray-800 border border-purple-600/50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4">2. Choose and Install a Premium Template</h3>
        <div className="max-h-80 overflow-y-auto space-y-4 pr-2 border-t border-gray-700 pt-4">

          {/* Premium Template: Code Gen */}
          <div className="bg-gray-900 rounded-lg p-4">
            <h4 className="text-lg font-medium text-purple-400 mb-2">Code Generator</h4>
            <p className="text-gray-300 mb-3 text-sm">A powerful template for building a custom code generation tool for any programming language, powered by the latest LLMs.</p>
            <div className="bg-black rounded-md p-3 flex items-center justify-between">
              <code className="text-green-400 font-mono">genai-premium install code_gen</code>
              <CopyButton text="genai-premium install code_gen" />
            </div>
          </div>

          {/* Premium Template: Transcriber */}
          <div className="bg-gray-900 rounded-lg p-4">
            <h4 className="text-lg font-medium text-purple-400 mb-2">Real-time Transcriber</h4>
            <p className="text-gray-300 mb-3 text-sm">An advanced pipeline for real-time audio transcription and speaker diarization using state-of-the-art speech-to-text models.</p>
            <div className="bg-black rounded-md p-3 flex items-center justify-between">
              <code className="text-green-400 font-mono">genai-premium install transcriber</code>
              <CopyButton text="genai-premium install transcriber" />
            </div>
          </div>

        </div>
      </div>
    </div>
  ),
  
  "default": () => (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-white mb-4">Select a Topic</h1>
      <p className="text-xl text-gray-300">Choose a section from the sidebar to get started.</p>
    </div>
  )
};

const Docs = () => {
  const firstSection = Object.keys(sections)[0];
  const firstOption = sections[firstSection][0].key;

  const [selectedOption, setSelectedOption] = useState(firstOption);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const currentSection = Object.keys(sections).find(section => 
    sections[section].some(opt => opt.key === selectedOption)
  );

  const getContent = () => {
    const sectionContent = sections[currentSection];
    const option = sectionContent.find((o) => o.key === selectedOption);
    
    if (!option) return ContentComponents.default();
    
    const contentKey = option.content;
    const ContentComponent = ContentComponents[contentKey];
    
    return ContentComponent ? <ContentComponent /> : ContentComponents.default();
  };
  
  const SidebarToggleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
  );

  return (
    <div className="flex min-h-screen bg-[#111111] text-gray-300 pt-20">
      <aside
        className={`bg-black border-r border-gray-800 transition-all duration-300 ease-in-out overflow-hidden ${isSidebarOpen ? 'w-64 p-6' : 'w-0 p-0'}`}
      >
        {Object.keys(sections).map((section) => (
          <div key={section} className="mb-8">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
              {section}
            </h3>
            <ul className="space-y-1">
              {sections[section].map((opt) => (
                <li key={opt.key}>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedOption(opt.key);
                    }}
                    className={`relative block px-2 py-1.5 rounded-md text-base transition-colors duration-200 group ${
                      selectedOption === opt.key ? 'text-white font-semibold' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    {opt.label}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-0.5 transition-transform duration-300 ease-out ${
                        selectedOption === opt.key
                          ? 'scale-x-100 bg-[#7DBF5F]'
                          : 'scale-x-0'
                      }`}
                    ></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>

      <main className="flex-1 p-8 transition-all duration-300 ease-in-out overflow-y-auto">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="mb-6 p-2 rounded-md bg-gray-800 hover:bg-gray-700 text-white transition-colors duration-200"
          aria-label="Toggle sidebar"
        >
          <SidebarToggleIcon />
        </button>
        <div
          className="max-w-none"
          style={{ fontFamily: '"Share Tech Mono Static", monospace' }}
        >
          {getContent()}
        </div>
      </main>
    </div>
  );
};

export default Docs;
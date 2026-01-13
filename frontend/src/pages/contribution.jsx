/* eslint-disable no-unused-vars */
import { useRef, useState, useEffect } from "react";
import axios from "axios";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  Modal,
  Box,
  CircularProgress,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Alert,
  Button,
  Typography,
  IconButton,
} from "@mui/material";
import toast, { Toaster } from "react-hot-toast";

// --- API SETUP ---
const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/api/contributions`,
});

API.interceptors.request.use((req) => {
  const profile = localStorage.getItem("profile");
  if (profile) {
    req.headers.Authorization = `Bearer ${JSON.parse(profile).token}`;
  }
  return req;
});

const forbiddenExtensions = [
  ".jpg",
  ".jpeg",
  ".png",
  ".pdf",
  ".pptx",
  ".webp",
  ".gif",
  ".bmp",
  ".tiff",
  ".svg",
];
const isForbiddenFile = (fileName) =>
  forbiddenExtensions.some((ext) => fileName.toLowerCase().endsWith(ext));

// --- MAIN COMPONENT ---
const ContributionPage = () => {
  const [user] = useState(JSON.parse(localStorage.getItem("profile")));
  const [contributions, setContributions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const firstName = user?.result?.name.split(" ")[0];

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        const { data } = await API.get("/my-contributions");
        setContributions(data);
      } catch (error) {
        console.error("Failed to fetch contributions", error);
        toast.error("Could not load your contributions.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchContributions();
  }, []);

  const handleContributionAdded = (newContribution) => {
    setContributions((prev) => [newContribution, ...prev]);
  };

  const handleContributionDeleted = (deletedId) => {
    setContributions((prev) => prev.filter((c) => c.id !== deletedId));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black pt-24">
        <CircularProgress sx={{ color: "#7DBF5F" }} />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-black text-white p-8 pt-24"
      style={{ fontFamily: '"Mozilla Headline", sans-serif' }}
    >
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 5000,
          style: {
            fontFamily: '"Mozilla Headline", sans-serif',
            background: "#000",
            color: "#7DBF5F",
            border: "1px solid #7DBF5F",
          },
          success: { style: { background: "#000", color: "#7DBF5F" } },
          error: {
            style: {
              background: "#000",
              color: "#FF5B5B",
              border: "1px solid #FF5B5B",
            },
          },
        }}
      />

      {contributions.length === 0 ? (
        <InitialUploadView
          onContributionAdded={handleContributionAdded}
          firstName={firstName}
        />
      ) : (
        <DashboardView
          contributions={contributions}
          onContributionAdded={handleContributionAdded}
          onContributionDeleted={handleContributionDeleted}
        />
      )}
    </div>
  );
};

// --- SUB-COMPONENTS ---

const InitialUploadView = ({ onContributionAdded, firstName }) => {
  // ... (This component remains the same as your last version, no changes needed)
  const fileInputRef = useRef();
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [showSave, setShowSave] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [contributionType, setContributionType] = useState("open-source");
  const [projectName, setProjectName] = useState("");
  const [paidWarning, setPaidWarning] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (isForbiddenFile(file.name)) {
      toast.error(
        "File type not allowed. Please upload code files or a zip archive."
      );
      e.target.value = "";
      return;
    }
    setSelectedFile(file);
    setProjectName(file.name.split(".").slice(0, -1).join("."));
    setUploading(true);
    setShowSave(false);
    setTimeout(() => {
      setUploading(false);
      setShowSave(true);
    }, 1500);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFileChange({ target: { files: e.dataTransfer.files } });
  };

  const handleSave = () => setModalOpen(true);
  const handleModalClose = () => setModalOpen(false);

  const handleConfirmSave = async () => {
    if (!selectedFile || !projectName) {
      toast.error("Project name and file are required.");
      return;
    }
    setModalOpen(false);
    setShowSave(false);

    const formData = new FormData();
    formData.append("projectFile", selectedFile);
    formData.append("projectName", projectName);
    formData.append("category", contributionType);

    const toastId = toast.loading("Submitting your contribution...");
    try {
      const { data } = await API.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Contribution submitted successfully!", { id: toastId });
      onContributionAdded(data);
    } catch (error) {
      toast.error("Submission failed. Please try again.", { id: toastId });
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full pt-16">
      <section className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white">
          Hello {firstName}! Let's Contribute to GenAI-Colosseum
        </h1>
      </section>
      <div
        onClick={() => fileInputRef.current.click()}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="w-full max-w-3xl min-h-[350px] border-4 border-dashed border-gray-700 hover:border-[#7DBF5F] rounded-xl flex flex-col items-center justify-center bg-gray-900/50 cursor-pointer mb-8 shadow-lg transition-all duration-300"
      >
        <CloudUploadIcon
          className="text-[#7DBF5F] mb-4"
          style={{ fontSize: 70 }}
        />
        <h2 className="text-3xl font-bold mb-4 text-center text-white">
          Upload Your Project
        </h2>
        <p
          className="text-gray-400 mb-2 text-center"
          style={{ fontFamily: '"Share Tech Mono", monospace' }}
        >
          Drag & drop a file or zip archive here
        </p>
        <input
          ref={fileInputRef}
          type="file"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </div>
      {selectedFile && !uploading && (
        <p
          className="mb-4 text-gray-300"
          style={{ fontFamily: '"Share Tech Mono", monospace' }}
        >
          Selected: {selectedFile.name}
        </p>
      )}
      {uploading && (
        <div className="flex flex-col items-center mb-4">
          <CircularProgress size={50} sx={{ color: "#7DBF5F" }} />
          <span className="mt-4 font-medium text-[#7DBF5F]">
            Analyzing file...
          </span>
        </div>
      )}
      {showSave && (
        <button
          className="px-8 py-3 bg-[#7DBF5F] text-black rounded-lg font-bold text-lg shadow-lg hover:bg-green-500 transition-colors"
          onClick={handleSave}
        >
          Save Contribution
        </button>
      )}
      <Modal open={modalOpen} onClose={handleModalClose}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 450,
            bgcolor: "black",
            border: "1px solid #333",
            boxShadow: 24,
            p: 4,
            borderRadius: "12px",
            color: "white",
            outline: "none",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontFamily: '"Mozilla Headline", sans-serif', mb: 2 }}
          >
            Confirm Your Contribution
          </Typography>
          <input
            type="text"
            placeholder="Project Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="w-full px-4 py-2 mb-4 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#7DBF5F]"
          />
          <FormControl>
            <RadioGroup
              row
              value={contributionType}
              onChange={(e) => {
                setContributionType(e.target.value);
                setPaidWarning(e.target.value === "paid");
              }}
            >
              <FormControlLabel
                value="open-source"
                control={
                  <Radio
                    sx={{
                      color: "#7DBF5F",
                      "&.Mui-checked": { color: "#7DBF5F" },
                    }}
                  />
                }
                label="Open Source"
              />
              <FormControlLabel
                value="paid"
                control={
                  <Radio
                    sx={{
                      color: "#7DBF5F",
                      "&.Mui-checked": { color: "#7DBF5F" },
                    }}
                  />
                }
                label="Paid"
              />
            </RadioGroup>
          </FormControl>
          {paidWarning && (
            <Alert
              severity="warning"
              sx={{
                mt: 2,
                bgcolor: "rgba(255, 165, 0, 0.1)",
                color: "white",
                fontFamily: '"Share Tech Mono", monospace',
              }}
            >
              Paid projects undergo a review that may take 3-4 working days. They may be accepted or Defaulted to Open Source Based on quality.
            </Alert>
          )}
          <div className="flex justify-end mt-6 gap-4">
            <Button
              onClick={handleModalClose}
              sx={{
                color: "white",
                borderColor: "gray",
                "&:hover": { borderColor: "white" },
              }}
              variant="outlined"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmSave}
              sx={{
                bgcolor: "#7DBF5F",
                color: "black",
                "&:hover": { bgcolor: "#69a84f" },
              }}
              variant="contained"
            >
              Confirm & Submit
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

const DashboardView = ({
  contributions,
  onContributionAdded,
  onContributionDeleted,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div>
      <div className="flex justify-between items-center mb-8 pt-20">
        <h1 className="text-3xl font-bold">Your Contributions</h1>
        <Button
          onClick={() => setModalOpen(true)}
          sx={{
            bgcolor: "#7DBF5F",
            color: "black",
            "&:hover": { bgcolor: "#69a84f" },
            fontFamily: '"Mozilla Headline", sans-serif',
            fontWeight: "bold",
          }}
          variant="contained"
        >
          New Contribution
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {contributions.map((c) => (
          <ContributionTile
            key={c.id}
            contribution={c}
            onDeleted={onContributionDeleted}
          />
        ))}
      </div>
      <UploadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onContributionAdded={onContributionAdded}
      />
    </div>
  );
};

const ContributionTile = ({ contribution, onDeleted }) => {
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);

  const handleDelete = async () => {
    const toastId = toast.loading("Deleting contribution...");
    try {
      await API.delete(`/${contribution.id}`);
      toast.success("Contribution deleted.", { id: toastId });
      onDeleted(contribution.id);
    } catch (error) {
      toast.error("Failed to delete contribution.", { id: toastId });
      console.error(error);
    }
    setConfirmModalOpen(false);
  };

  const getStatusColor = (status) => {
    if (status === "approved") return "text-green-400";
    if (status === "pending") return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <>
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex flex-col justify-between h-full relative">
        <IconButton
          onClick={() => setConfirmModalOpen(true)}
          size="small"
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            color: "gray",
            "&:hover": { color: "red" },
          }}
        >
          <DeleteIcon />
        </IconButton>
        <div>
          <Typography variant="h6" className="font-bold truncate pr-8">
            {contribution.projectName}
          </Typography>
          <Typography variant="caption" className="text-gray-500">
            {new Date(contribution.createdAt).toLocaleDateString()}
          </Typography>
        </div>
        <div className="mt-4 flex justify-between items-center">
          <span
            className={`capitalize px-2 py-1 text-xs font-semibold rounded-full ${
              contribution.category === "paid"
                ? "bg-yellow-500/20 text-yellow-400"
                : "bg-green-500/20 text-green-400"
            }`}
          >
            {contribution.category.replace("-", " ")}
          </span>
          <span
            className={`capitalize font-bold text-sm ${getStatusColor(
              contribution.status
            )}`}
          >
            {contribution.status}
          </span>
        </div>
      </div>
      {/* Confirmation Modal */}
      <Modal open={confirmModalOpen} onClose={() => setConfirmModalOpen(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "black",
            border: "1px solid #333",
            boxShadow: 24,
            p: 4,
            borderRadius: "12px",
            color: "white",
            outline: "none",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontFamily: '"Mozilla Headline", sans-serif', mb: 2 }}
          >
            Confirm Deletion
          </Typography>
          <Typography
            sx={{
              fontFamily: '"Share Tech Mono", monospace',
              color: "gray.300",
            }}
          >
            Do you really want to cancel your project application for "
            {contribution.projectName}"?
          </Typography>
          <div className="flex justify-end mt-6 gap-4">
            <Button
              onClick={() => setConfirmModalOpen(false)}
              sx={{
                color: "white",
                borderColor: "gray",
                "&:hover": { borderColor: "white" },
              }}
              variant="outlined"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              sx={{
                bgcolor: "#ef4444",
                color: "white",
                "&:hover": { bgcolor: "#dc2626" },
              }}
              variant="contained"
            >
              Confirm
            </Button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

const UploadModal = ({ open, onClose, onContributionAdded }) => {
  const [projectName, setProjectName] = useState("");
  const [contributionType, setContributionType] = useState("open-source");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [paidWarning, setPaidWarning] = useState(false);

  const handleSubmit = async () => {
    if (!selectedFile || !projectName) {
      toast.error("Project name and file are required.");
      return;
    }
    setIsUploading(true);
    const formData = new FormData();
    formData.append("projectFile", selectedFile);
    formData.append("projectName", projectName);
    formData.append("category", contributionType);
    try {
      const { data } = await API.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Contribution submitted successfully!");
      onContributionAdded(data);
      onClose();
    } catch (error) {
      toast.error("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 500,
          bgcolor: "black",
          border: "1px solid #333",
          boxShadow: 24,
          p: 4,
          borderRadius: "12px",
          color: "white",
          outline: "none",
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontFamily: '"Mozilla Headline", sans-serif', mb: 3 }}
        >
          New Contribution
        </Typography>
        <div className="space-y-6">
          <input
            type="text"
            placeholder="Project Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="w-full px-4 py-2 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#7DBF5F]"
          />
          <input
            type="file"
            onChange={(e) => setSelectedFile(e.target.files[0])}
            className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#7DBF5F] file:text-black hover:file:bg-green-500"
          />
          <FormControl>
            <RadioGroup
              row
              value={contributionType}
              onChange={(e) => {
                setContributionType(e.target.value);
                setPaidWarning(e.target.value === "paid");
              }}
            >
              <FormControlLabel
                value="open-source"
                control={
                  <Radio
                    sx={{
                      color: "#7DBF5F",
                      "&.Mui-checked": { color: "#7DBF5F" },
                    }}
                  />
                }
                label="Open Source"
              />
              <FormControlLabel
                value="paid"
                control={
                  <Radio
                    sx={{
                      color: "#7DBF5F",
                      "&.Mui-checked": { color: "#7DBF5F" },
                    }}
                  />
                }
                label="Paid"
              />
            </RadioGroup>
          </FormControl>
          {paidWarning && (
            <Alert
              severity="warning"
              sx={{
                mt: 2,
                bgcolor: "rgba(255, 165, 0, 0.1)",
                color: "white",
                fontFamily: '"Share Tech Mono", monospace',
              }}
            >
              Paid projects undergo a review that may take 3-4 working days.
              They may be accepted or Defaulted to Open Source Based on quality.
            </Alert>
          )}
        </div>
        <div className="flex justify-end mt-8 gap-4">
          <Button
            onClick={onClose}
            sx={{
              color: "white",
              borderColor: "gray",
              "&:hover": { borderColor: "white" },
            }}
            variant="outlined"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isUploading}
            sx={{
              bgcolor: "#7DBF5F",
              color: "black",
              "&:hover": { bgcolor: "#69a84f" },
            }}
            variant="contained"
          >
            {isUploading ? (
              <CircularProgress size={24} sx={{ color: "black" }} />
            ) : (
              "Submit"
            )}
          </Button>
        </div>
      </Box>
    </Modal>
  );
};

export default ContributionPage;

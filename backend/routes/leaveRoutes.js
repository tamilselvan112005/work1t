const express = require("express");
const router = express.Router();
const { applyLeave } = require("../controllers/leaveController");
const { verifyToken } = require("../middleware/authMiddleware");

const multer = require("multer");

const Leave = require("../models/Leave"); 

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post(
  "/apply",
  verifyToken,
  upload.single("proof"), 
  applyLeave
);


router.get('/', verifyToken, async (req, res) => {
    try {
       
        const leaves = await Leave.find({ student: req.user.id }); 
        
        res.status(200).json(leaves);
    } catch (error) {
        console.error("Error fetching leaves:", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// ⭐ NEW ROUTE: Fetch ALL requests for the Mentor Dashboard
// Fetch requests specifically for the logged-in Mentor
// Fetch requests specifically for the logged-in Mentor (Case-Insensitive)
// Fetch requests specifically for the logged-in Mentor OR CP
router.get('/all-requests', verifyToken, async (req, res) => {
    try {
        const { mentor, cp } = req.query; // ⭐ Grab BOTH from the URL
        
        let query = {};
        
        // If it's a mentor asking, filter by their name
        if (mentor) {
            query = { mentorName: { $regex: new RegExp(`^${mentor.trim()}$`, 'i') } };
        } 
        // ⭐ FIX: If it's a CP asking, filter by THEIR name!
        else if (cp) {
            query = { chairpersonName: { $regex: new RegExp(`^${cp.trim()}$`, 'i') } };
        }
        
        const leaves = await Leave.find(query); 
        res.status(200).json(leaves);
    } catch (error) {
        console.error("Error fetching requests:", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// ⭐ NEW ROUTE: Update the status of a specific request
// Update the status of a specific request
router.put('/:id/status', verifyToken, async (req, res) => {
    try {
        const updatedLeave = await Leave.findByIdAndUpdate(
            req.params.id, 
            { $set: req.body }, // ⭐ FIX: This allows us to update multiple fields at once
            { new: true } 
        );
        res.status(200).json(updatedLeave);
    } catch (error) {
        res.status(500).json({ message: "Failed to update status" });
    }
});

module.exports = router;
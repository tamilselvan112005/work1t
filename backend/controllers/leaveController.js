const Leave = require("../models/Leave");

// APPLY LEAVE
exports.applyLeave = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    // ⭐ FIX: Destructure the new name fields from the request body
    let { 
      type, 
      reason, 
      startDate, 
      endDate, 
      studentName,     // Added
      mentorName, 
      semester,     // Added
      chairpersonName  // Added
    } = req.body;

    // normalize type
    type = type.toLowerCase();

    const studentId = req.user.id;

    // Only check limit for LEAVE
    if (type === "leave") {
      const leaveCount = await Leave.countDocuments({
        student: studentId,
        type: "leave",
        semester: 1,
      });

      if (leaveCount >= 10) {
        return res.status(400).json({
          message: "Leave limit reached (10 per semester)",
        });
      }
    }

    // ✅ handle uploaded file (multer)
    const proofFile = req.file ? req.file.filename : null;

    // ⭐ FIX: Pass the new fields into the MongoDB document creation
    const newLeave = new Leave({
      student: studentId,
      studentName,      // Added
      mentorName,       // Added
      chairpersonName,  // Added
      type,
      reason,
      startDate,
      endDate,
      semester: semester,
      proof: proofFile, 
    });

    await newLeave.save();

    res.status(200).json({
      message: "Request submitted successfully",
    });

  } catch (err) {
    console.log("APPLY LEAVE ERROR:", err);
    res.status(500).json({
      error: err.message,
    });
  }
};
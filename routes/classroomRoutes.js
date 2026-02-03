const express = require("express");
const router = express.Router();
const ctrl = require("./classroomController");

router.post("/", (req, res) => {
  try {
    const result = ctrl.addClassroom(req.body);
    res.status(result.success ? 201 : 400).json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: "Internal server error." });
  }
});

router.get("/", (req, res) => {
  try {
    res.status(200).json(ctrl.getAllClassrooms());
  } catch (err) {
    res.status(500).json({ success: false, message: "Internal server error." });
  }
});

router.post("/allocate", (req, res) => {
  try {
    const { totalStudents } = req.body;
    const result = ctrl.allocateExam(totalStudents);
    res.status(result.success ? 200 : 400).json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: "Internal server error." });
  }
});

module.exports = router;

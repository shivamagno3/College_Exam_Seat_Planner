const express = require("express");
const path = require("path");
const classroomRoutes = require("./routes/classroomRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());                        
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/classrooms", classroomRoutes);
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Endpoint not found." });
});
app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Something went wrong on the server." });
});
app.listen(PORT, () => {
  console.log(`\n🎓  College Exam Seat Planner running at http://localhost:${PORT}\n`);
});

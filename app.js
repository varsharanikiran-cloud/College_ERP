const express = require("express");
const cors = require("cors");

const verifyToken = require("./middleware/authMiddleware");
const authorizeRoles = require("./middleware/roleMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/faculty", require("./routes/facultyRoutes"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));
app.use("/api/subjects", require("./routes/subjectRoutes"));
app.use("/api/results", require("./routes/resultRoutes"));
app.use("/api/fees", require("./routes/feeRoutes"));
app.use("/api/timetable", require("./routes/timetableRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/notices", require("./routes/noticeRoutes"));


// =================== ROLE BASED ROUTES ===================

// Principal
app.get(
    "/api/principal",
    verifyToken,
    authorizeRoles("Principal"),
    (req, res) => {
        res.json({
            message: "Welcome Principal"
        });
    }
);

// HOD
app.get(
    "/api/hod",
    verifyToken,
    authorizeRoles("HOD"),
    (req, res) => {
        res.json({
            message: "Welcome HOD"
        });
    }
);

// Staff
app.get(
    "/api/staff",
    verifyToken,
    authorizeRoles("Staff"),
    (req, res) => {
        res.json({
            message: "Welcome Staff"
        });
    }
);

// Student
app.get(
    "/api/student",
    verifyToken,
    authorizeRoles("Student"),
    (req, res) => {
        res.json({
            message: "Welcome Student"
        });
    }
);


// Profile
app.get(
    "/api/profile",
    verifyToken,
    (req, res) => {
        res.json({
            message: "Welcome to College ERP",
            user: req.user
        });
    }
);


// Home
app.get("/", (req, res) => {
    res.send("College ERP API Running");
});

module.exports = app;
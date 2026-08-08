require("dotenv").config({ path: __dirname + "/.env" });

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Report = require("./models/Report");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());


// ==========================================
// HOME
// ==========================================

app.get("/", (req, res) => {
    res.json({
        message: "PULSE Community Intelligence API is running!"
    });
});


// ==========================================
// GET ALL REPORTS
// ==========================================

app.get("/api/reports", async (req, res) => {
    try {
        const { category, status, search } = req.query;

        let query = {};

        // Filter by category
        if (category) {
            query.category = {
                $regex: category,
                $options: "i"
            };
        }

        // Filter by status
        if (status) {
            query.status = {
                $regex: status,
                $options: "i"
            };
        }

        // Search
        if (search) {
            query.$or = [
                {
                    title: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    description: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    category: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    location: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ];
        }

        const reports = await Report.find(query).sort({
            createdAt: -1
        });

        res.json({
            count: reports.length,
            reports
        });

    } catch (error) {
        console.error("Get reports error:", error);

        res.status(500).json({
            message: "Failed to get reports",
            error: error.message
        });
    }
});


// ==========================================
// GET ONE REPORT
// ==========================================

app.get("/api/reports/:id", async (req, res) => {
    try {
        const report = await Report.findOne({
            id: Number(req.params.id)
        });

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        res.json(report);

    } catch (error) {
        console.error("Get report error:", error);

        res.status(500).json({
            message: "Failed to get report",
            error: error.message
        });
    }
});


// ==========================================
// CREATE REPORT
// ==========================================

app.post("/api/reports", async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            location
        } = req.body;

        // Validation
        if (!title || !description || !category || !location) {
            return res.status(400).json({
                message: "All fields are required",
                required: [
                    "title",
                    "description",
                    "category",
                    "location"
                ]
            });
        }

        // Find the latest report ID
        const lastReport = await Report.findOne().sort({
            id: -1
        });

        const newId = lastReport
            ? lastReport.id + 1
            : 1;

        const newReport = await Report.create({
            id: newId,
            title: title.trim(),
            description: description.trim(),
            category: category.trim(),
            location: location.trim(),
            status: "Reported"
        });

        res.status(201).json({
            message: "Report created successfully",
            report: newReport
        });

    } catch (error) {
        console.error("Create report error:", error);

        res.status(500).json({
            message: "Failed to create report",
            error: error.message
        });
    }
});


// ==========================================
// UPDATE REPORT STATUS
// ==========================================

app.patch("/api/reports/:id/status", async (req, res) => {
    try {
        const allowedStatuses = [
            "Reported",
            "Verified",
            "In Progress",
            "Resolved"
        ];

        const { status } = req.body;

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status",
                allowedStatuses
            });
        }

        const report = await Report.findOneAndUpdate(
            {
                id: Number(req.params.id)
            },
            {
                status: status
            },
            {
                new: true
            }
        );

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        res.json({
            message: "Report status updated successfully",
            report
        });

    } catch (error) {
        console.error("Update status error:", error);

        res.status(500).json({
            message: "Failed to update report status",
            error: error.message
        });
    }
});


// ==========================================
// DELETE REPORT
// ==========================================

app.delete("/api/reports/:id", async (req, res) => {
    try {
        const report = await Report.findOneAndDelete({
            id: Number(req.params.id)
        });

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        res.json({
            message: "Report deleted successfully",
            report
        });

    } catch (error) {
        console.error("Delete report error:", error);

        res.status(500).json({
            message: "Failed to delete report",
            error: error.message
        });
    }
});


// ==========================================
// CONNECT MONGODB + START SERVER
// ==========================================

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(PORT, () => {
            console.log(
                `Server running on http://localhost:${PORT}`
            );
        });
    })
    .catch((error) => {
        console.error(
            "MongoDB connection failed:",
            error.message
        );
    });
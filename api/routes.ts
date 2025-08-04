import type { Express } from "express";
// Server imports removed for Vercel deployment
import { storage } from "./storage";
import { analyzeCandidateForPosition, parseResumeText } from "./services/openai";
import { authenticateUser, registerUser, verifyToken } from "./services/auth";
import { 
  insertApplicationSchema, 
  insertJobSchema, 
  insertLeaveApplicationSchema,
  insertAnnouncementSchema,
  insertInterviewSchema 
} from "./shared/schema";
import multer from "multer";
import path from "path";

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.doc', '.docx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, DOC, and DOCX files are allowed.'));
    }
  },
});

// Auth middleware
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  const user = verifyToken(token);
  if (!user) {
    return res.status(403).json({ message: 'Invalid or expired token' });
  }

  req.user = user;
  next();
};

export async function registerRoutes(app: Express): Promise<void> {
  // Auth routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password required" });
      }

      const result = await authenticateUser(email, password);
      if (!result) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      res.json(result);
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/register", async (req, res) => {
    try {
      const { email, password, fullName, phone, role } = req.body;
      
      if (!email || !password || !fullName) {
        return res.status(400).json({ message: "Email, password, and full name required" });
      }

      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const result = await registerUser({ email, password, fullName, phone, role });
      res.status(201).json(result);
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Don't send password
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Dashboard stats
  app.get("/api/dashboard/stats", authenticateToken, async (req: any, res) => {
    try {
      const applications = await storage.getApplications();
      const interviews = await storage.getInterviews();
      
      const stats = {
        newApplications: applications.length,
        interviews: interviews.filter(i => i.status === 'scheduled').length,
        timeToHire: "18 days", // Mock data for now
        bestFit: applications.filter(app => app.aiFitLevel === 'best_fit').length,
        pipeline: {
          applied: applications.filter(app => app.status === 'applied').length,
          screening: applications.filter(app => app.status === 'screening').length,
          interview: applications.filter(app => app.status === 'interview').length,
          final: applications.filter(app => app.status === 'final').length,
          offer: applications.filter(app => app.status === 'offer').length,
        }
      };
      
      res.json(stats);
    } catch (error) {
      console.error("Dashboard stats error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Applications
  app.get("/api/applications", authenticateToken, async (req, res) => {
    try {
      const applications = await storage.getApplications();
      res.json(applications);
    } catch (error) {
      console.error("Get applications error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/applications/:id", authenticateToken, async (req, res) => {
    try {
      const application = await storage.getApplication(req.params.id);
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      res.json(application);
    } catch (error) {
      console.error("Get application error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/applications", upload.single('resume'), async (req, res) => {
    try {
      const applicationData = insertApplicationSchema.parse(req.body);
      
      // If resume file was uploaded, set the URL
      if (req.file) {
        applicationData.resumeUrl = `/uploads/${req.file.filename}`;
      }

      const application = await storage.createApplication(applicationData);
      
      // If we have a job ID, analyze the application with AI
      if (applicationData.jobId) {
        const job = await storage.getJob(applicationData.jobId);
        if (job) {
          try {
            const analysis = await analyzeCandidateForPosition(
              {
                fullName: applicationData.fullName,
                experienceLevel: applicationData.experienceLevel,
                degree: applicationData.degree,
                university: applicationData.university,
                cgpa: applicationData.cgpa?.toString(),
                coverLetter: applicationData.coverLetter || undefined,
              },
              job.requirements
            );

            // Update application with AI analysis
            await storage.updateApplication(application.id, {
              aiScore: analysis.score,
              aiFitLevel: analysis.fitLevel,
              aiAnalysis: analysis,
            });
          } catch (aiError) {
            console.error("AI analysis error:", aiError);
            // Continue without AI analysis if it fails
          }
        }
      }

      res.status(201).json(application);
    } catch (error) {
      console.error("Create application error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.patch("/api/applications/:id", authenticateToken, async (req, res) => {
    try {
      const updatedApplication = await storage.updateApplication(req.params.id, req.body);
      if (!updatedApplication) {
        return res.status(404).json({ message: "Application not found" });
      }
      res.json(updatedApplication);
    } catch (error) {
      console.error("Update application error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Jobs
  app.get("/api/jobs", async (req, res) => {
    try {
      const jobs = await storage.getJobs();
      res.json(jobs);
    } catch (error) {
      console.error("Get jobs error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/jobs", authenticateToken, async (req: any, res) => {
    try {
      const jobData = { ...insertJobSchema.parse(req.body), createdBy: req.user.id };
      const job = await storage.createJob(jobData);
      res.status(201).json(job);
    } catch (error) {
      console.error("Create job error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Interviews
  app.get("/api/interviews", authenticateToken, async (req, res) => {
    try {
      const interviews = await storage.getInterviews();
      res.json(interviews);
    } catch (error) {
      console.error("Get interviews error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/interviews", authenticateToken, async (req: any, res) => {
    try {
      const interviewData = { ...insertInterviewSchema.parse(req.body), interviewerId: req.user.id };
      const interview = await storage.createInterview(interviewData);
      res.status(201).json(interview);
    } catch (error) {
      console.error("Create interview error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Leave Applications
  app.get("/api/leave-applications", authenticateToken, async (req: any, res) => {
    try {
      let leaveApplications;
      if (req.user.role === 'admin') {
        leaveApplications = await storage.getLeaveApplications();
      } else {
        leaveApplications = await storage.getLeaveApplicationsByEmployeeId(req.user.id);
      }
      res.json(leaveApplications);
    } catch (error) {
      console.error("Get leave applications error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/leave-applications", authenticateToken, async (req: any, res) => {
    try {
      const leaveData = { ...insertLeaveApplicationSchema.parse(req.body), employeeId: req.user.id };
      const leaveApplication = await storage.createLeaveApplication(leaveData);
      res.status(201).json(leaveApplication);
    } catch (error) {
      console.error("Create leave application error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.patch("/api/leave-applications/:id", authenticateToken, async (req, res) => {
    try {
      const updatedLeave = await storage.updateLeaveApplication(req.params.id, req.body);
      if (!updatedLeave) {
        return res.status(404).json({ message: "Leave application not found" });
      }
      res.json(updatedLeave);
    } catch (error) {
      console.error("Update leave application error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Announcements
  app.get("/api/announcements", authenticateToken, async (req, res) => {
    try {
      const announcements = await storage.getAnnouncements();
      res.json(announcements);
    } catch (error) {
      console.error("Get announcements error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/announcements", authenticateToken, async (req: any, res) => {
    try {
      const announcementData = { ...insertAnnouncementSchema.parse(req.body), createdBy: req.user.id };
      const announcement = await storage.createAnnouncement(announcementData);
      res.status(201).json(announcement);
    } catch (error) {
      console.error("Create announcement error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Documents
  app.get("/api/documents", authenticateToken, async (req: any, res) => {
    try {
      let documents;
      if (req.user.role === 'admin') {
        documents = await storage.getDocuments();
      } else {
        documents = await storage.getDocumentsByEmployeeId(req.user.id);
      }
      res.json(documents);
    } catch (error) {
      console.error("Get documents error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Utility routes
  app.post("/api/calendar/schedule", authenticateToken, async (req, res) => {
    try {
      // Mock Google Calendar integration
      const { candidateEmail, datetime, meetingTitle } = req.body;
      
      // In a real implementation, this would integrate with Google Calendar API
      const meetingUrl = `https://meet.google.com/generated-meeting-id`;
      
      res.json({
        success: true,
        meetingUrl,
        message: "Interview scheduled successfully",
      });
    } catch (error) {
      console.error("Schedule meeting error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/whatsapp/send", authenticateToken, async (req, res) => {
    try {
      const { phone, message } = req.body;
      
      // Generate WhatsApp click-to-chat URL
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodedMessage}`;
      
      res.json({
        success: true,
        whatsappUrl,
        message: "WhatsApp message link generated",
      });
    } catch (error) {
      console.error("WhatsApp send error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // For Vercel, we don't need to create a server
  return Promise.resolve();
}

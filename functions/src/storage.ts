import { 
  type User, 
  type InsertUser,
  type Job,
  type InsertJob,
  type Application,
  type InsertApplication,
  type Interview,
  type InsertInterview,
  type LeaveApplication,
  type InsertLeaveApplication,
  type Announcement,
  type InsertAnnouncement,
  type Document,
  type InsertDocument
} from "./shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<User>): Promise<User | undefined>;
  
  // Jobs
  getJobs(): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, job: Partial<Job>): Promise<Job | undefined>;
  
  // Applications
  getApplications(): Promise<Application[]>;
  getApplication(id: string): Promise<Application | undefined>;
  getApplicationsByJobId(jobId: string): Promise<Application[]>;
  createApplication(application: InsertApplication): Promise<Application>;
  updateApplication(id: string, application: Partial<Application>): Promise<Application | undefined>;
  
  // Interviews
  getInterviews(): Promise<Interview[]>;
  getInterview(id: string): Promise<Interview | undefined>;
  getInterviewsByApplicationId(applicationId: string): Promise<Interview[]>;
  createInterview(interview: InsertInterview): Promise<Interview>;
  updateInterview(id: string, interview: Partial<Interview>): Promise<Interview | undefined>;
  
  // Leave Applications
  getLeaveApplications(): Promise<LeaveApplication[]>;
  getLeaveApplication(id: string): Promise<LeaveApplication | undefined>;
  getLeaveApplicationsByEmployeeId(employeeId: string): Promise<LeaveApplication[]>;
  createLeaveApplication(leaveApplication: InsertLeaveApplication): Promise<LeaveApplication>;
  updateLeaveApplication(id: string, leaveApplication: Partial<LeaveApplication>): Promise<LeaveApplication | undefined>;
  
  // Announcements
  getAnnouncements(): Promise<Announcement[]>;
  getAnnouncement(id: string): Promise<Announcement | undefined>;
  createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement>;
  
  // Documents
  getDocuments(): Promise<Document[]>;
  getDocument(id: string): Promise<Document | undefined>;
  getDocumentsByEmployeeId(employeeId: string): Promise<Document[]>;
  createDocument(document: InsertDocument): Promise<Document>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private jobs: Map<string, Job> = new Map();
  private applications: Map<string, Application> = new Map();
  private interviews: Map<string, Interview> = new Map();
  private leaveApplications: Map<string, LeaveApplication> = new Map();
  private announcements: Map<string, Announcement> = new Map();
  private documents: Map<string, Document> = new Map();

  constructor() {
    // Initialize with some default admin user
    const adminId = randomUUID();
    const admin: User = {
      id: adminId,
      email: "admin@talentrix.com",
      password: "admin123", // In real app, this would be hashed
      role: "admin",
      fullName: "John Smith",
      phone: "+1 (555) 123-4567",
      profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(adminId, admin);
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      role: insertUser.role || "candidate",
      phone: insertUser.phone || null,
      profileImage: insertUser.profileImage || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, userUpdate: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...userUpdate, updatedAt: new Date() };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Jobs
  async getJobs(): Promise<Job[]> {
    return Array.from(this.jobs.values());
  }

  async getJob(id: string): Promise<Job | undefined> {
    return this.jobs.get(id);
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const id = randomUUID();
    const job: Job = {
      ...insertJob,
      id,
      status: insertJob.status || "active",
      salaryMin: insertJob.salaryMin || null,
      salaryMax: insertJob.salaryMax || null,
      createdBy: insertJob.createdBy || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.jobs.set(id, job);
    return job;
  }

  async updateJob(id: string, jobUpdate: Partial<Job>): Promise<Job | undefined> {
    const job = this.jobs.get(id);
    if (!job) return undefined;
    
    const updatedJob = { ...job, ...jobUpdate, updatedAt: new Date() };
    this.jobs.set(id, updatedJob);
    return updatedJob;
  }

  // Applications
  async getApplications(): Promise<Application[]> {
    return Array.from(this.applications.values());
  }

  async getApplication(id: string): Promise<Application | undefined> {
    return this.applications.get(id);
  }

  async getApplicationsByJobId(jobId: string): Promise<Application[]> {
    return Array.from(this.applications.values()).filter(app => app.jobId === jobId);
  }

  async createApplication(insertApplication: InsertApplication): Promise<Application> {
    const id = randomUUID();
    const application: Application = {
      ...insertApplication,
      id,
      status: insertApplication.status || "applied",
      candidateId: insertApplication.candidateId || null,
      jobId: insertApplication.jobId || null,
      resumeUrl: insertApplication.resumeUrl || null,
      salaryExpectation: insertApplication.salaryExpectation || null,
      cgpa: insertApplication.cgpa || null,
      coverLetter: insertApplication.coverLetter || null,
      aiScore: null,
      aiFitLevel: null,
      aiAnalysis: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.applications.set(id, application);
    return application;
  }

  async updateApplication(id: string, applicationUpdate: Partial<Application>): Promise<Application | undefined> {
    const application = this.applications.get(id);
    if (!application) return undefined;
    
    const updatedApplication = { ...application, ...applicationUpdate, updatedAt: new Date() };
    this.applications.set(id, updatedApplication);
    return updatedApplication;
  }

  // Interviews
  async getInterviews(): Promise<Interview[]> {
    return Array.from(this.interviews.values());
  }

  async getInterview(id: string): Promise<Interview | undefined> {
    return this.interviews.get(id);
  }

  async getInterviewsByApplicationId(applicationId: string): Promise<Interview[]> {
    return Array.from(this.interviews.values()).filter(interview => interview.applicationId === applicationId);
  }

  async createInterview(insertInterview: InsertInterview): Promise<Interview> {
    const id = randomUUID();
    const interview: Interview = {
      ...insertInterview,
      id,
      status: insertInterview.status || "scheduled",
      applicationId: insertInterview.applicationId || null,
      interviewerId: insertInterview.interviewerId || null,
      meetingUrl: insertInterview.meetingUrl || null,
      notes: insertInterview.notes || null,
      feedback: insertInterview.feedback || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.interviews.set(id, interview);
    return interview;
  }

  async updateInterview(id: string, interviewUpdate: Partial<Interview>): Promise<Interview | undefined> {
    const interview = this.interviews.get(id);
    if (!interview) return undefined;
    
    const updatedInterview = { ...interview, ...interviewUpdate, updatedAt: new Date() };
    this.interviews.set(id, updatedInterview);
    return updatedInterview;
  }

  // Leave Applications
  async getLeaveApplications(): Promise<LeaveApplication[]> {
    return Array.from(this.leaveApplications.values());
  }

  async getLeaveApplication(id: string): Promise<LeaveApplication | undefined> {
    return this.leaveApplications.get(id);
  }

  async getLeaveApplicationsByEmployeeId(employeeId: string): Promise<LeaveApplication[]> {
    return Array.from(this.leaveApplications.values()).filter(leave => leave.employeeId === employeeId);
  }

  async createLeaveApplication(insertLeaveApplication: InsertLeaveApplication): Promise<LeaveApplication> {
    const id = randomUUID();
    const leaveApplication: LeaveApplication = {
      ...insertLeaveApplication,
      id,
      employeeId: insertLeaveApplication.employeeId || null,
      status: "pending",
      approvedBy: null,
      approvedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.leaveApplications.set(id, leaveApplication);
    return leaveApplication;
  }

  async updateLeaveApplication(id: string, leaveUpdate: Partial<LeaveApplication>): Promise<LeaveApplication | undefined> {
    const leaveApplication = this.leaveApplications.get(id);
    if (!leaveApplication) return undefined;
    
    const updatedLeaveApplication = { ...leaveApplication, ...leaveUpdate, updatedAt: new Date() };
    this.leaveApplications.set(id, updatedLeaveApplication);
    return updatedLeaveApplication;
  }

  // Announcements
  async getAnnouncements(): Promise<Announcement[]> {
    return Array.from(this.announcements.values());
  }

  async getAnnouncement(id: string): Promise<Announcement | undefined> {
    return this.announcements.get(id);
  }

  async createAnnouncement(insertAnnouncement: InsertAnnouncement): Promise<Announcement> {
    const id = randomUUID();
    const announcement: Announcement = {
      ...insertAnnouncement,
      id,
      type: insertAnnouncement.type || "info",
      createdBy: insertAnnouncement.createdBy || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.announcements.set(id, announcement);
    return announcement;
  }

  // Documents
  async getDocuments(): Promise<Document[]> {
    return Array.from(this.documents.values());
  }

  async getDocument(id: string): Promise<Document | undefined> {
    return this.documents.get(id);
  }

  async getDocumentsByEmployeeId(employeeId: string): Promise<Document[]> {
    return Array.from(this.documents.values()).filter(doc => doc.employeeId === employeeId);
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const id = randomUUID();
    const document: Document = {
      ...insertDocument,
      id,
      description: insertDocument.description || null,
      employeeId: insertDocument.employeeId || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.documents.set(id, document);
    return document;
  }
}

export const storage = new MemStorage();

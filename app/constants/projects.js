import { User2, MessageCircleMore, MessageSquareMore, ScreenShare, Workflow, FolderClosed, FolderOpen, Milestone, Users2, ShieldQuestionIcon, TestTubeDiagonalIcon, PenLineIcon, AlertCircle, BookMarked } from "lucide-vue-next"   
       
export const projects = [
    {
        id: "1",
        title: "Chat Me",
        subtitle: "A modern Chat application platform",
        description: `ChatMe is a real-time messaging application that enables seamless communication between users. 
        It supports instant message delivery, organized conversations, and a modern, responsive interface designed for smooth user experience.
        The application focuses on speed, reliability, and intuitive design — providing users with a familiar chat experience similar to modern messaging platforms. 
        mostly Inspired By Telegram.`,
        type: "FullStack",
        uses: ['React', 'Express', 'Socket', 'Node.js', 'TailwindCSS', 'MongoDB', 'Zustand', 'CSS', 'more...'],
        url: "https://mern-chat-app-rho-blue.vercel.app",
        github: "https://github.com/eyobWebDev/MernChatApp",
        images: Array.from({length: 7}, (_, i) => `/images/chat-me/${i + 1}.PNG`),
        features: [
            {
                title: "Real-Time Messaging",
                subtitles: ["Instant message delivery", "Live updates without page refresh", "Real-time conversation synchronization"],
                icon: MessageCircleMore
            },
            {
                title: "User System",
                subtitles: ["Secure user authentication", "User profile management", "Online/offline presence indicators"],
                icon: User2
            },
            {
                title: "Message Features",
                subtitles: ["Text messaging", "Timestamps", "Responsive message bubbles"],
                icon: MessageSquareMore
            },
            {
                title: "Responsive UI",
                subtitles: ["Mobile-friendly layout", "Clean modern chat interface", "Smooth interaction experience"],
                icon: ScreenShare
            }
        ],
    },
    {
        id: "2",
        title: "TaskFlow",
        subtitle: "A modern Task and project management tool",
        description: `TaskFlow is a full-featured project and team management platform designed to help teams organize work efficiently across multiple workspaces. 
        It provides structured collaboration tools, role-based access control, milestone tracking, and task assignment to streamline team productivity.
        The platform allows organizations to create separate workspaces, manage multiple projects within each workspace, and coordinate team members with clearly defined roles and responsibilities. 
        TaskFlow's intuitive interface and comprehensive features make it an ideal solution for teams of all sizes looking to enhance their project management capabilities.`,
        type: "FullStack",
        uses: ['React', 'Express', 'TailwindCSS', 'Node.js', 'MongoDB', 'Zustand', 'ShadCN', 'more...'],
        url: "https://task-flow-red-pi.vercel.app",
        github: "https://github.com/eyobWebDev/Task-Flow",
        features: [
            {
                title: "Workspace Management",
                subtitles: ["Create multiple workspaces for different teams or departments", "Invite members to specific workspaces", "Isolated project environments per workspace"],
                icon: Workflow
            },
            {
                title: "Project Management",
                subtitles: ["Create and manage multiple projects inside a workspace", "Assign project members with roles like Admin or Member", "Set project-level visibility and permissions"],
                icon: FolderClosed
            },
            {
                title: "Task Management",
                subtitles: ["Create tasks within projects", "Assign tasks to specific team members", "Add descriptions, due dates, and statuses", "Track task progress and completion", "Organize tasks for better workflow management"],
                icon: FolderOpen
            },
            {
                title: "Milestone Tracking",
                subtitles: ["Create milestones for important project goals", "Set deadlines for milestone completion", "Monitor overall project health"],
                icon: Milestone
            },
            {
                title: "Team Collaboration",
                subtitles: ["Send workspace and project invitations", "Role-based access control", "Clear responsibility distribution", "Organized team structure"],
                icon: Users2
            },
        ],
        images: Array.from({length: 9}, (_, i) => `/images/taskflow/${i + 1}.PNG`)
    },
    {
        id: "3",
        title: "Lumen Academy Web App",
        subtitle: "A Live Exam and Learning platform for students and teachers",
        description: `Lumen Web App is a full-stack online examination platform designed to simplify the creation, management, and execution of live exams. 
        It enables educators and administrators to upload questions, organize structured question pools, and conduct timed live assessments with real-time monitoring and automated evaluation.
        The system is built to handle structured academic workflows — from question management to live exam delivery — while ensuring performance, reliability, and a smooth user experience.`,
        type: "FullStack",
        uses: ['React', 'Express', 'TailwindCSS', 'more...'],
        url: "https://lumen-academy-web-app.vercel.app",
        github: "https://github.com/eyobWebDev/Lumen-Academy-Web-App",
        features: [
            {
                title: "Question & Content Management",
                subtitles: ["Create and manage subjects", "Organize question pools by subject and section", "Add multiple-choice questions with formatted mathematical expressions", "Structured content management for academic use"],
                icon: ShieldQuestionIcon
            },
            {
                title: "Exam Creation System",
                subtitles: ["Create custom exams from question pools", "Select questions by subject or section", "Save exams as drafts or publish instantly", "Support for various question formats and exam types"],
                icon: PenLineIcon
            },
            {
                title: "Live Exam Mode",
                subtitles: ["Conduct real-time live exams", "Countdown timer with automatic submission", "Answer selection tracking"],
                icon: AlertCircle
            },
            {
                title: "Auto Grading & Results",
                subtitles: ["Automatic evaluation of objective questions", "Instant score calculation"],
                icon: BookMarked
            }
        ],
        images: Array.from({length: 7}, (_, i) => `/images/lumen-web-app/${i + 1}.PNG`)
    }
]
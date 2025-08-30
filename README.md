# TaskFlow - Modern Task Management Application

A comprehensive task management and team collaboration platform built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Beautiful glassmorphism design with responsive layout
- **Task Management**: Kanban board with drag-and-drop functionality
- **Team Collaboration**: Real-time announcements and team communication
- **Email Composer**: Advanced email composition with rich text editing
- **User Authentication**: Secure login/signup with profile management
- **Dashboard Analytics**: Comprehensive overview of tasks and team performance
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS with custom glassmorphism effects
- **Backend**: Supabase (Database, Authentication, Real-time)
- **State Management**: React Context API
- **Form Handling**: React Hook Form with validation
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd task-management-app-v2
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── dashboard/         # Dashboard pages
│   ├── auth/             # Authentication pages
│   └── globals.css       # Global styles
├── components/           # Reusable components
│   ├── ui/              # Basic UI components
│   └── layout/          # Layout components
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
├── hooks/               # Custom React hooks
├── lib/                 # Third-party library configurations
└── styles/              # Additional styling files
```

## 🎨 Design System

- **Colors**: Purple gradient theme with glassmorphism effects
- **Typography**: Clean, modern font hierarchy
- **Components**: Consistent design language across all UI elements
- **Responsive**: Mobile-first approach with breakpoint optimization

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

### Code Style

- ESLint configuration for code quality
- Prettier for code formatting
- TypeScript for type safety
- Consistent naming conventions

## 📱 Features Overview

### Dashboard
- Overview of tasks, team members, and recent activity
- Quick action buttons for common operations
- Statistics and analytics cards

### Task Management
- Create, edit, and delete tasks
- Kanban board with drag-and-drop
- Task filtering and sorting
- Due date tracking and notifications

### Team Collaboration
- Team member management
- Real-time announcements
- Comment system on tasks
- Activity feed

### Email Composer
- Rich text editor
- Template system
- Recipient management
- Draft saving

## 🚀 Deployment

The application is optimized for deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on every push to main branch

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Supabase for the backend infrastructure
- Lucide for the beautiful icons

---

**TaskFlow** - Streamline your workflow, enhance your productivity.
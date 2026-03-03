# Hackathon AI in Service of Society - جامعة سطيف 1

## 🎯 Project Overview

This is the official website for the **"AI in Service of Society"** Hackathon organized by the **University of Setif 1 (جامعة سطيف 1)** in Algeria. The hackathon is scheduled for **February 26-27, 2025** and aims to promote innovation and the use of modern technologies in developing practical solutions that contribute to improving society through artificial intelligence.

**Official Website**: [https://hackathon.univ-setif.dz/](https://hackathon.univ-setif.dz/)

### Core Mission

The hackathon encourages participants to:
- **Innovate and Develop**: Create innovative solutions using AI
- **Guidance and Mentorship**: Provide guidance and support to participants
- **Competition and Challenges**: Engage in competitive challenges and problem-solving

---

## ✨ Key Features

### 🏠 Landing Page
- **Hero Section**: Eye-catching introduction with call-to-action for registration
- **About Section**: Detailed information about the hackathon's nature and objectives
- **Experience Timeline**: Visual timeline showcasing hackathon phases and activities
- **Tech Stack Display**: Showcase of technologies and tools used
- **Testimonials/Feedbacks**: Participant testimonials and feedback
- **Contact Form**: Direct communication channel for inquiries
- **3D Visualizations**: Interactive 3D graphics using Three.js for enhanced user experience

### 🤖 AI-Powered Project Idea Generator
- **Interactive Questionnaire**: Six strategic questions to understand participant needs:
  1. What problem do you want to solve?
  2. Who is your target audience?
  3. What market gaps do you notice?
  4. How do you see technology being used in the project?
  5. What skills or resources do you possess?
  6. What type of profit are you looking to achieve?
- **Google Gemini Integration**: Uses Google's Gemini AI model to generate personalized project ideas
- **Chat History**: View and manage conversation history
- **Export Functionality**: Download generated project ideas as text files
- **Arabic Language Support**: Fully localized interface in Arabic

### 🎯 Challenge/Quiz System
- **Timed Questions**: Interactive quiz with 45-second timer per question
- **Multiple Choice**: Answer multiple-choice questions
- **Score Tracking**: Real-time score calculation
- **Progress Management**: Navigate through questions with immediate feedback
- **Admin Management**: Administrators can create, edit, and manage questions through Filament admin panel

### 📧 Contact & FAQ System
- **Contact Form**: Users can submit inquiries and messages
- **FAQ Management**: Admin panel for managing frequently asked questions
- **Email Integration**: Contact form submissions stored in database
- **User Feedback**: Collect and manage participant feedback

### 🔐 Authentication System
- **User Registration**: Secure account creation
- **Email Verification**: Email verification for account activation
- **Password Management**: Password reset and recovery
- **Profile Management**: User profile editing and management
- **Protected Routes**: Secure access to authenticated features

### 👨‍💼 Admin Panel (Filament)
- **User Management**: Create, edit, and manage user accounts
- **Question Management**: Full CRUD operations for quiz questions
- **FAQ Management**: Manage frequently asked questions
- **Dashboard**: Overview of system statistics and activities

---

## 🛠️ Tech Stack

### Backend

#### Framework & Core
- **Laravel 11**: Modern PHP framework for robust backend development
- **PHP 8.2+**: Latest PHP version with enhanced performance
- **MySQL/PostgreSQL**: Relational database for data persistence

#### Authentication & Security
- **Laravel Breeze**: Authentication scaffolding with email verification
- **Laravel Sanctum**: API token authentication
- **Email Verification**: Secure account verification system

#### Admin & Management
- **Filament 3.2**: Beautiful admin panel built on Livewire
- **Admin Resources**: Pre-built CRUD interfaces for:
  - Users
  - Questions
  - FAQs

#### Development Tools
- **Laravel Tinker**: Interactive REPL for Laravel
- **Laravel Pint**: Code style fixer
- **Pest PHP**: Modern testing framework
- **Laravel Pail**: Real-time log viewer

### Frontend

#### Core Framework
- **React 18.3**: Modern UI library for building interactive interfaces
- **TypeScript 5.7**: Type-safe JavaScript for better code quality
- **Inertia.js 2.0**: Seamless SPA experience without API complexity

#### UI & Styling
- **Tailwind CSS 3.4**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives:
  - Dropdown Menu, Label, Slot
- **Framer Motion 12.0**: Advanced animations and transitions
- **Lucide React**: Beautiful icon library
- **React Icons**: Additional icon sets

#### 3D Graphics & Visualization
- **Three.js 0.172**: 3D graphics library
- **React Three Fiber 8.17**: React renderer for Three.js
- **React Three Drei 9.121**: Useful helpers for React Three Fiber
- **Maath**: Math utilities for 3D calculations

#### Forms & Input
- **Headless UI 2.2**: Unstyled, accessible UI components
- **Tailwind Forms**: Form styling plugin
- **Class Variance Authority**: Component variant management
- **clsx & tailwind-merge**: Conditional class utilities

#### AI Integration
- **Google Generative AI SDK**: Integration with Google Gemini AI
- **Gemini 1.5 Flash**: Fast and efficient AI model for project idea generation

#### Utilities
- **File Saver**: Download files from the browser
- **React Markdown**: Markdown rendering
- **React Selection Highlighter**: Text highlighting functionality
- **React Tilt**: 3D tilt effects
- **React Vertical Timeline**: Timeline component
- **Embla Carousel**: Carousel/slider component
- **EmailJS**: Email service integration

### Build Tools & Development

#### Build System
- **Vite 6.0**: Next-generation frontend build tool
- **Laravel Vite Plugin**: Seamless integration between Laravel and Vite
- **TypeScript Compiler**: Type checking and compilation

#### Development Environment
- **Concurrently**: Run multiple development servers simultaneously
- **Hot Module Replacement**: Instant updates during development

### Additional Tools
- **Ziggy 2.0**: Generate JavaScript route helpers from Laravel routes
- **PostCSS**: CSS processing with Autoprefixer

---

## 📁 Project Structure

```
hackathon/
├── app/
│   ├── Filament/              # Admin panel resources
│   │   └── Resources/
│   │       ├── FaqResource/
│   │       ├── QuestionResource/
│   │       └── UserResource/
│   ├── Http/
│   │   ├── Controllers/       # Application controllers
│   │   │   ├── Auth/          # Authentication controllers
│   │   │   ├── ContactController.php
│   │   │   └── ProfileController.php
│   │   ├── Middleware/        # Custom middleware
│   │   └── Requests/          # Form request validation
│   ├── Models/                # Eloquent models
│   │   ├── User.php
│   │   ├── Question.php
│   │   └── Faq.php
│   └── Providers/             # Service providers
│
├── resources/
│   ├── js/
│   │   ├── Components/       # Reusable React components
│   │   │   ├── Home/          # Landing page components
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── About.tsx
│   │   │   │   ├── Experience.tsx
│   │   │   │   ├── Tech.tsx
│   │   │   │   ├── Feedbacks.tsx
│   │   │   │   ├── Contact.tsx
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── canvas/    # 3D graphics components
│   │   │   ├── Ai/            # AI generator components
│   │   │   └── ui/            # UI components
│   │   ├── Layouts/           # Page layouts
│   │   ├── Pages/             # Inertia page components
│   │   │   ├── Auth/          # Authentication pages
│   │   │   ├── Challenge/     # Quiz/challenge pages
│   │   │   ├── IdeaAi.tsx     # AI idea generator
│   │   │   └── Profile/       # Profile management
│   │   ├── assets/            # Static assets
│   │   ├── constants/         # Constants and config
│   │   ├── hoc/               # Higher-order components
│   │   ├── lib/               # Utility functions
│   │   └── types/             # TypeScript definitions
│   └── views/                 # Blade templates
│
├── routes/
│   ├── web.php                # Web routes
│   └── auth.php               # Authentication routes
│
└── database/
    └── migrations/             # Database schema migrations
```

---

## 🚀 Installation & Setup

### Prerequisites
Ensure you have the following installed:
- **PHP** >= 8.2
- **Composer** (PHP dependency manager)
- **Node.js** >= 16
- **npm** or **yarn** or **pnpm**
- **MySQL** or **PostgreSQL**
- **Laravel CLI** (optional but recommended)

### Installation Steps

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd hackathon
```

#### 2. Install Backend Dependencies
```bash
composer install
```

#### 3. Install Frontend Dependencies
```bash
npm install  # or yarn install or pnpm install
```

#### 4. Environment Configuration
```bash
cp .env.example .env
php artisan key:generate
```

#### 5. Configure Database
Edit the `.env` file with your database credentials:
```ini
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=hackathon_db
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

#### 6. Configure Google Gemini API
Add to your `.env` file:
```ini
GOOGLE_GEMINI_API_KEYS=your_api_key_1,your_api_key_2
```
You can add multiple API keys separated by commas for load balancing.

#### 7. Configure EmailJS (Optional - for contact form)
Add to your `.env` file:
```ini
EMAILJS_SERVICE_ID=your_service_id
EMAILJS_TEMPLATE_ID=your_template_id
EMAILJS_PUBLIC_KEY=your_public_key
```

#### 8. Run Database Migrations
```bash
php artisan migrate --seed
```

#### 9. Build Frontend Assets
```bash
npm run build  # or yarn build or pnpm build
```

#### 10. Start Development Servers

**Option 1: Run separately**
```bash
# Terminal 1: Laravel server
php artisan serve

# Terminal 2: Vite dev server
npm run dev
```

**Option 2: Run concurrently (recommended)**
```bash
composer run dev
```
This command runs Laravel server, queue worker, Pail logs, and Vite dev server simultaneously.

---

## 📖 Usage

After completing the setup, access the application at:
```
http://127.0.0.1:8000
```

### Getting Started

1. **Visit the Landing Page**: Explore the hackathon information and register
2. **Use AI Idea Generator**: Navigate to `/Ai` to generate project ideas
3. **Participate in Challenges**: Access the quiz/challenge system (requires authentication)
4. **Contact Organizers**: Use the contact form for inquiries
5. **Admin Access**: Access Filament admin panel at `/admin` (requires admin credentials)

### AI Idea Generator Workflow

1. Navigate to the AI Idea Generator page
2. Answer six strategic questions about your project vision
3. Submit the form to generate AI-powered project ideas
4. View the generated ideas in the chat history
5. Download the ideas as a text file for reference

### Challenge/Quiz System

1. Log in to your account
2. Access the challenge page
3. Start the quiz (45 seconds per question)
4. Answer questions and track your score
5. View results at the end

---

## 🔧 Additional Commands

### Cache Management
```bash
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
```

### Run Tests
```bash
php artisan test
```

### Production Optimization
```bash
php artisan optimize
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Code Style
```bash
php artisan pint
```

### Admin Panel Access
Access the Filament admin panel at:
```
http://127.0.0.1:8000/admin
```

---

## 🎨 Design Philosophy

The hackathon website features:
- **Modern Dark Theme**: Sleek dark interface with vibrant accents
- **3D Visualizations**: Interactive 3D graphics using Three.js
- **Smooth Animations**: Framer Motion for delightful interactions
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Arabic RTL Support**: Full right-to-left layout support
- **Accessibility**: Radix UI components ensure WCAG compliance

---

## 🔐 Security Features

- **CSRF Protection**: Laravel's built-in CSRF token validation
- **XSS Protection**: Automatic output escaping
- **SQL Injection Prevention**: Eloquent ORM with parameter binding
- **Password Hashing**: Bcrypt password encryption
- **Email Verification**: Required for account activation
- **Route Protection**: Middleware-based authentication
- **Admin Authorization**: Role-based access control

---

## 📝 Database Schema

### Core Models

- **Users**: User accounts with authentication
- **Questions**: Quiz/challenge questions with choices and correct answers
- **FAQs**: Frequently asked questions and contact form submissions

### Relationships

- Users have many Questions (if needed for tracking)
- FAQs are standalone contact submissions

---

## 🌐 API Integration

### Google Gemini AI
- **Model**: Gemini 1.5 Flash
- **Purpose**: Generate project ideas based on user input
- **API Key Management**: Supports multiple API keys for load balancing
- **Language**: Arabic language support

### EmailJS (Optional)
- **Purpose**: Send contact form emails
- **Integration**: Client-side email sending

---

## 🎯 Hackathon Information

### Event Details
- **Title**: AI in Service of Society (الذكاء الاصطناعي في خدمة المجتمع)
- **Organizer**: University of Setif 1 - Business Incubator (حاضنة الأعمال بجامعة سطيف 1)
- **Date**: February 26-27, 2025 (26-27 فيفري 2025)
- **Format**: In-person event (حضوري)
- **Edition**: First Edition (الطبعة الأولى)

### Registration
Participants can register through the Google Form link provided on the landing page.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

---

## 👨‍💻 Development Team

Developed for the University of Setif 1 Hackathon.

---

## 🙏 Acknowledgments

- **University of Setif 1**: For organizing the hackathon
- **Laravel Community**: For the excellent framework
- **Inertia.js Team**: For seamless SPA integration
- **Filament Team**: For the beautiful admin panel
- **Google**: For Gemini AI API
- **Three.js Community**: For 3D graphics capabilities
- All open-source contributors whose packages made this possible

---

## 📞 Contact

For inquiries about the hackathon, please visit the official website:
**https://hackathon.univ-setif.dz/**

---

**Good luck to all participants! 🚀✨**

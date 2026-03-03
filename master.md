# React UI Components Master File

## Table of Contents

1. [Entry Point](#entry-point)
2. [Pages](#pages)
3. [Layouts](#layouts)
4. [Home Components](#home-components)
5. [3D Canvas Components](#3d-canvas-components)
6. [AI Components](#ai-components)
7. [UI Components](#ui-components)
8. [Constants & Types](#constants--types)

---

## Entry Point

### resources/js/app.tsx

```typescript
import './bootstrap';
import '../css/app.css';

import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(`./Pages/${name}.tsx`, import.meta.glob('./Pages/**/*.tsx')),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        color: '#4B5563',
    },
});
```

---

## Pages

### resources/js/Pages/Welcome.tsx

```typescript
import { BrowserRouter } from "react-router-dom";
import { About, Experience, Hero, Navbar, Works, StarsCanvas, Feedbacks, Footer, Contact,Tech } from '@/Components/Home';
import HomeLayout from "@/Layouts/HomeLayout";
import { Head } from "@inertiajs/react";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Head title="Home" />

      <div className="app-container">
        <HomeLayout>
          <div className="relative z-0 bg-[#00040F]">
            <div>
              <div className="relative">
                <StarsCanvas />
                {/*<div className="w-96 h-96 absolute bg-[#0061FF] rounded-full blur-[200px] -top-32 -left-32"></div>*/}
                <Hero />
              </div>
            </div>
            <About />
            <Experience />

            <Tech />
            <Feedbacks />
            <div className="relative">
              <StarsCanvas />
              <Contact />
            </div>
          </div>
        </HomeLayout>
      </div>
    </BrowserRouter>
  );
}

export default App;
```

### resources/js/Pages/IdeaAi.tsx

```typescript
import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { saveAs } from "file-saver";
import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import ChatHistory from "@/Components/Ai/ChatHistory";
import Loading from "@/Components/Ai/Loading";
import { Send, Trash2, Lightbulb, ChevronRight, AlertCircle, Users, Zap, Cpu, PenTool, TrendingUp } from "lucide-react";
import HomeLayout from "@/Layouts/HomeLayout";
import { Head } from "@inertiajs/react";

interface ChatMessage {
  type: 'user' | 'bot';
  message: string;
}

export default function IdeaAi({ apiKey, test }: { apiKey: string; test: string }) {
  const [questions, setQuestions] = useState({
    questionOne: "",
    questionTwo: "",
    questionThree: "",
    questionFour: "",
    questionFive: "",
    questionSix: ""
  });
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const handleUserInput = (key: string, value: string) => {
    setQuestions(prev => ({ ...prev, [key]: value }));
  };

  const sendMessage = async () => {
    const allQuestions = Object.values(questions);
    if (allQuestions.some(q => !q.trim())) {
      return;
    }

    setIsLoading(true);
    try {
      const combinedInput = `من خلال هذه الأجوبة قدم لي فكرة مشروع :
        1. ما المشكلة التي ترغب في حلها؟ ${questions.questionOne}
        2. من هو جمهورك المستهدف؟ ${questions.questionTwo}
        3. ما هي الفجوات التي تلاحظها في السوق؟ ${questions.questionThree}
        4. كيف ترى استخدام التكنولوجيا في المشروع؟ ${questions.questionFour}
        5. ما هي المهارات أو الموارد التي تمتلكها؟ ${questions.questionFive}
        6. ما نوع الربح الذي تتطلع لتحقيقه؟ ${questions.questionSix}
      `;

      const result = await model.generateContent(combinedInput);
      const response = await result.response;
      const responseText = response.text();

      setChatHistory([
        ...chatHistory,
        { type: "bot", message: responseText },
      ]);

      const blob = new Blob([responseText], { type: "text/plain;charset=utf-8" });
      saveAs(blob, "project_idea.txt");
    } catch (error) {
      console.error("حدث خطأ أثناء إرسال الرسالة", error);
    } finally {
      setQuestions({
        questionOne: "",
        questionTwo: "",
        questionThree: "",
        questionFour: "",
        questionFive: "",
        questionSix: ""
      });
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setChatHistory([]);
  };

  const questionFields = [
    {
      key: "questionOne",
      label: "ما المشكلة التي ترغب في حلها؟",
      icon: <AlertCircle className="w-5 h-5 text-blue-600" />
    },
    {
      key: "questionTwo",
      label: "من هو جمهورك المستهدف؟",
      icon: <Users className="w-5 h-5 text-blue-600" />
    },
    {
      key: "questionThree",
      label: "ما هي الفجوات التي تلاحظها في السوق؟",
      icon: <Zap className="w-5 h-5 text-blue-600" />
    },
    {
      key: "questionFour",
      label: "كيف ترى استخدام التكنولوجيا في المشروع؟",
      icon: <Cpu className="w-5 h-5 text-blue-600" />
    },
    {
      key: "questionFive",
      label: "ما هي المهارات أو الموارد التي تمتلكها؟",
      icon: <PenTool className="w-5 h-5 text-blue-600" />
    },
    {
      key: "questionSix",
      label: "ما نوع الربح الذي تتطلع لتحقيقه؟",
      icon: <TrendingUp className="w-5 h-5 text-blue-600" />
    }
  ];

  return (
    <HomeLayout>
      <Head title="Chat with Ai" />

    <div className="min-h-screen pt-20 bg-primary flex flex-col items-center py-8 px-4 rtl">
      <div className="w-full max-w-3xl">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Lightbulb className="w-10 h-10 text-[#00F7FF]" />
          <h1 className="text-4xl font-bold text-[#00F7FF] text-center">
            مولد أفكار المشاريع
          </h1>
        </div>

        <Card className="w-full mb-8 shadow-lg bg-tertiary border-0">
          <CardHeader className="bg-[#00F7FF] rounded-t-lg p-4">
            <CardTitle className="text-white text-end text-xl font-semibold">
              محادثاتي
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ChatHistory chatHistory={chatHistory} />
            <Loading isLoading={isLoading} />
          </CardContent>
        </Card>

        <Card className="w-full shadow-lg bg-tertiary border-0">
          <CardHeader className="bg-purple-600 rounded-t-lg p-4">
            <CardTitle className="text-white text-end text-xl font-semibold">
              أسئلة المشروع
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 ">
            <div className="grid grid-cols-1 gap-4">
              {questionFields.map(({ key, label, icon }) => (
                <div key={key}  className="flex justify-end items-center space-x-3 ">

                    <div className="w-full">
                        <Label className="block mb-2 text-right text-white font-medium">
                            {label}
                        </Label>
                        <div className="relative ">

                            <Input
                            className="text-right text-white border-0 bg-gray-800  rounded-lg p-3 pl-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            value={questions[key as keyof typeof questions]}
                            onChange={(e) => handleUserInput(key, e.target.value)}
                            placeholder="أدخل إجابتك هنا"
                            />

                        </div>
                    </div>
                    <div className="relative flex items-end p-3 pointer-events-none bg-gray-100 rounded-full">
                        {icon}
                    </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-6">
              <Button
                onClick={sendMessage}
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <span>جاري الإرسال...</span>
                    <ChevronRight className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    <span>إرسال</span>
                    <Send className="w-5 h-5" />
                  </>
                )}
              </Button>
              <Button
                variant="secondary"
                onClick={clearChat}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2"
              >
                <span>مسح الدردشة</span>
                <Trash2 className="w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    </HomeLayout>
  );
}
```

---

## Layouts

### resources/js/Layouts/HomeLayout.tsx

```typescript
import ApplicationLogo from '@/Components/ApplicationLogo';
import { Footer, Navbar } from '@/Components/Home';
import { PropsWithChildren } from 'react';

export default function HomeLayout({ children }: PropsWithChildren) {
    return (
        <div>
            <Navbar />
            {children}
            <Footer />
        </div>
    );
}
```

---

## Home Components

### resources/js/Components/Home/Navbar.tsx

```typescript
import React, { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { navLinks } from "@/constants";
import { hackathonLogo, menu, close } from "@/assets";
import { PageProps } from "@/types";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import ResponsiveNavLink from "../ResponsiveNavLink";

const Navbar = () => {
  const { auth } = usePage<PageProps>().props;
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 z-20 transition-colors duration-300 ${
        scrolled ? "bg-primary text-white" : "text-white bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <Link className="flex w-1/3 items-center gap-2" href={route("welcome")}>
            <img src={hackathonLogo} alt="logo" className="w-10 h-10 object-contain" />
            <p>Ai in service of sociaty</p>
          </Link>

          {/* Desktop Menu Links */}
          <div className="w-1/3 hidden md:flex justify-center">
            <div className="flex items-baseline space-x-4">
              {navLinks.map((nav) => (
                <Link
                  key={nav.id}
                  href={route(nav.link)}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    active === nav.title
                      ? "bg-blue-400 text-white"
                      : "hover:bg-blue-300 hover:text-white"
                  }`}
                  onClick={() => setActive(nav.title)}
                >
                  {nav.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Auth Links */}
          <div className="w-1/3 hidden md:flex justify-end">

              <div className="flex items-center space-x-4">
                <a
                  href='https://docs.google.com/forms/d/e/1FAIpQLSdFnzdCogUZq__MMmXS8_-rRkOOyp9DQQhZw1RT0V9UVs77_A/viewform'
                  className="text-sm font-medium px-3 py-2 rounded-md hover:bg-blue-400 hover:text-white"
                >
                  التسجيل في المسابقة
                </a>

              </div>

          </div>

          {/* Mobile Menu Toggle */}
          <div className="mr-2 flex md:hidden">
            <button
              onClick={() => setToggle(!toggle)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-blue-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <img
                src={toggle ? close : menu}
                alt="menu"
                className="h-6 w-6"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {toggle && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 bg-[#1856BA] text-white space-y-1 sm:px-3">
            {navLinks.map((nav) => (
              <Link
                key={nav.id}
                href={route(nav.link)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  active === nav.title
                    ? "bg-blue-400 text-white"
                    : "hover:bg-blue-300 hover:text-white"
                }`}
                onClick={() => {
                  setToggle(false);
                  setActive(nav.title);
                }}
              >
                {nav.title}
              </Link>
            ))}

                <a
                  href='https://docs.google.com/forms/d/e/1FAIpQLSdFnzdCogUZq__MMmXS8_-rRkOOyp9DQQhZw1RT0V9UVs77_A/viewform'
                  className={`block px-3 py-2 rounded-md text-base font-medium ${

                      "hover:bg-blue-300 hover:text-white"
                  }`}
                >
                  التسجيل في المسابقة
                </a>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
```

### resources/js/Components/Home/Hero.tsx

```typescript
import { motion } from "framer-motion";
import { styles } from "@/styles";
import { ComputersCanvas } from "@/Components/Home/canvas";
import { Link } from "@inertiajs/react";

const Hero: React.FC = () => {
  return (
    <section className={`relative w-full h-screen mx-auto`}>
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-[#00F7FF]' />
          <div className='w-1 sm:h-80 h-40 blue-gradient' />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            مرحبا بكم في <span className='text-[#00F7FF]'>هاكاثون</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            الذكاء الاصطناعي في خدمة المجتمع <br className='sm:block hidden' />
            مسابقات، تحديات، وابتكار
          </p>
          <div className="mt-8">
            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLSdFnzdCogUZq__MMmXS8_-rRkOOyp9DQQhZw1RT0V9UVs77_A/viewform"
              className="bg-[#00F7FF] text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-[#00D4FF] transition-colors"
            >
              سجل الآن
            </Link>
          </div>
        </div>
      </div>

      <ComputersCanvas />

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
        <a href='#about'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
```

### resources/js/Components/Home/About.tsx

```typescript
import React from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "@/styles";
import { services } from "@/constants";
import { SectionWrapper } from "@/hoc";
import { fadeIn, textVariant } from "@/utils/motion";

interface ServiceCardProps {
  index: number;
  title: string;
  icon: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ index, title, icon }) => (
  <Tilt className='xs:w-[250px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >
        <img
          src={icon}
          alt='web-development'
          className='w-16 h-16 object-contain'
        />

        <h3 className='text-white text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About: React.FC = () => {
  return (
    <>
      <motion.div variants={textVariant(0.2)}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("up", "tween", 0.2, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I'm a skilled software developer with experience in TypeScript and
        JavaScript, and expertise in frameworks like React, Node.js, and
        Three.js. I'm a quick learner and collaborate closely with clients to
        create efficient, scalable, and user-friendly solutions that solve
        real-world problems. Let's work together to bring your ideas to life!
      </motion.p>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
```

### resources/js/Components/Home/Experience.tsx

```typescript
import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "@/styles";
import { experiences, experiencesnd } from "@/constants";
import { SectionWrapper } from "@/hoc";
import { textVariant } from "@/utils/motion";

interface Experience {
  title: string;
  company_name: string;
  icon: string;
  iconBg: string;
  points: string[];
}

const ExperienceCard: React.FC<Experience> = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "#1d1836",
        color: "#fff",
      }}
      contentArrowStyle={{ borderRight: "7px solid  #232631" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className='flex justify-center items-center w-full h-full'>
          <img
            src={experience.icon}
            alt={experience.company_name}
            className='w-[60%] h-[60%] object-contain'
          />
        </div>
      }
    >
      <div>
        <h3 className='text-white text-[24px] font-bold'>{experience.title}</h3>
        <p
          className='text-secondary text-[16px] font-semibold'
          style={{ margin: 0 }}
        >
          {experience.company_name}
        </p>
      </div>

      <ul className='mt-5 list-disc ml-5 space-y-2'>
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className='text-white-100 text-[14px] pl-1 tracking-wider'
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Experience: React.FC = () => {
  return (
    <>
      <motion.div variants={textVariant(0.2)}>
        <p className={`${styles.sectionSubText} text-center`}>
          What I have done so far
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Work Experience.
        </h2>
      </motion.div>

      <div className='mt-20 flex flex-col'>
        <VerticalTimeline>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`experience-${index}`}
              experience={experience}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
```

### resources/js/Components/Home/Tech.tsx

```typescript
import React, { useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";
import { technologies } from "@/constants";

type Technology = {
  name: string;
  icon: string;
};

const TechMarquee: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marqueeContainer = marqueeRef.current;
    if (!marqueeContainer) return;

    const marqueeContent = marqueeContainer.querySelector('.marquee-content') as HTMLDivElement;
    const marqueeWidth = marqueeContent.offsetWidth / 2;

    const animate = () => {
      let currentPosition = parseFloat(marqueeContent.style.transform?.replace('translateX(', '').replace('px)', '') || '0');

      if (Math.abs(currentPosition) >= marqueeWidth) {
        marqueeContent.style.transform = 'translateX(0px)';
      } else {
        marqueeContent.style.transform = `translateX(${currentPosition - 0.6}px)`;
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  // Duplicate technologies to create a seamless loop
  const duplicatedTechnologies = [...technologies, ...technologies];

  return (
    <section className="py-10 flex flex-col items-center justify-center my-10 overflow-hidden">
      <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] text-center my-10">
        من تنظيم
      </h2>

      <div ref={marqueeRef} className="w-full overflow-hidden relative">
        <div
          className="marquee-content flex"
          style={{
            width: 'fit-content',
            transform: 'translateX(0px)',
            display: 'inline-flex'
          }}
        >
          {duplicatedTechnologies.map((technology: Technology, index: number) => (
            <div
              key={`${technology.name}-${index}`}
              className="flex-shrink-0 mx-2 w-[250px]"
            >
              <Card className=" border-purple-500 bg-tertiary backdrop-blur-md hover:bg-slate-500 transition-colors">
                <CardHeader>
                  {/* <CardTitle className="text-white text-center">
                    {technology.name}
                  </CardTitle> */}
                </CardHeader>
                <CardContent className="flex justify-center items-center">
                  <img src={technology.icon} alt={technology.name} />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechMarquee;
```

### resources/js/Components/Home/Works.tsx

```typescript
import React from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "@/styles";
import { SectionWrapper } from "@/hoc";
import { fadeIn, textVariant } from "@/utils/motion";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/Components/ui/carousel"
import { Card, CardContent } from "../ui/card";

const Works: React.FC = () => {
  const images = [
    "/event1.png",
    "/event2.jpg",
    "/event3.jpg",
  ];

  return (
    <>
      <motion.div variants={textVariant(0.1)} className="text-center">
        <p className="sm:text-[18px] text-[14px] text-[#084695] uppercase tracking-wider">what are your events?</p>
        <h2 className={`${styles.sectionHeadText}`}>Events</h2>
      </motion.div>

      <div className='w-full flex justify-center'>
        <motion.p
          variants={fadeIn("up", "tween", 0.1, 1)}
          className='mt-3 text-2xl text-center leading-[40px]'
        >
          Following projects showcase my skills and experience through real-world examples. Each event is briefly described with links to resources. They reflect my ability to manage and organize projects effectively.
        </motion.p>
      </div>

      <div className="flex justify-center mt-8">
        <Carousel className="w-full max-w-5xl border-0 p-0">
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index}>
                <div className="p-0 flex justify-center">
                  <Card className="p-0">
                    <CardContent className="flex p-0 w-96 items-center justify-center">
                      <img src={image} alt={`Event ${index + 1}`} className="h-full w-full object-cover rounded-xl" />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </>
  );
};

export default SectionWrapper(Works, "works");
```

### resources/js/Components/Home/Feedbacks.tsx

```typescript
import React from "react";
import { motion } from "framer-motion";

import { styles } from "@/styles";
import { SectionWrapper } from "@/hoc";
import { fadeIn, textVariant } from "@/utils/motion";
import { testimonials } from "@/constants";

interface Testimonial {
  testimonial: string;
  name: string;
  designation: string;
  company: string;
  image: string;
}

interface FeedbackCardProps extends Testimonial {
  index: number;
}

const FeedbackCard: React.FC<FeedbackCardProps> = ({
  index,
  testimonial,
  name,
  designation,
  company,
  image,
}) => (
  <motion.div
    variants={fadeIn("left", "spring", index * 0.5, 0.75)}
    className=" bg-whiter p-10 rounded-3xl xs:w-[320px] w-full"
  >
    <p className="text-white font-black text-[48px]">"</p>

    <div className="mt-1">
      <p className="text-white tracking-wider text-[18px]">{testimonial}</p>

      <div className="mt-7 flex justify-between items-center gap-1">
        <div className="flex-1 flex flex-col">
          <p className="text-secondary font-medium text-[16px]">
           {name}
          </p>

        </div>

        <img
          src={image}
          alt={`feedback_by-${name}`}
          className="w-10 h-10 rounded-full object-cover"
        />
      </div>
    </div>
  </motion.div>
);

const Feedbacks: React.FC = () => {
  return (
    <div className={`mt-12 bg-darker rounded-[20px]`}>
      <div className={`bg-tertiary rounded-2xl ${styles.padding} text-right min-h-[300px]`}>
        <motion.div variants={textVariant(0.2)}> {/* Pass delay value here */}
          <p className={`${styles.sectionSubText} text-white`}>مراحل المسابقة</p>
          <h2 className={`${styles.sectionHeadText} text-white`}>رحلتك في الهاكثون</h2>
        </motion.div>
      </div>
      <div className={`-mt-20 pb-14 ${styles.paddingX} flex flex-wrap gap-7 text-right`}>
        {testimonials.map((testimonial, index) => (
          <FeedbackCard key={testimonial.name} index={index} {...testimonial} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "");
```

### resources/js/Components/Home/Contact.tsx

```typescript
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useForm } from "@inertiajs/react";

import { styles } from "@/styles";
import { EarthCanvas } from "@/Components/Home/canvas";
import { SectionWrapper } from "@/hoc";
import { slideIn } from "@/utils/motion";

const Contact: React.FC = () => {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData(event.target.name as keyof typeof data, event.target.value);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    post(route("contact.send"), {
      onSuccess: () => {
        alert("تم إرسال الرسالة بنجاح!");
        reset();
      },
      onError: (errors) => {
        console.error("حدث خطأ:", errors);
      },
    });
  };

  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="xl:mt-12 flex xl:flex-row-reverse flex-col gap-10 overflow-hidden">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-none p-8 rounded-2xl text-right"
      >
        <p className={`${styles.sectionSubText} text-[#00F7FF]`}>لاستفساراتكم</p>
        <h3 className={`${styles.sectionHeadText} text-white`}>تواصلوا معنا</h3>

        <div ref={ref} className="w-full my-10">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group text-white">
              <label htmlFor="name">الاسم</label>
              <input
                type="text"
                name="name"
                id="name"
                className="p-3 rounded bg-gray-700 border-0 text-white w-full my-2 text-right"
                value={data.name}
                onChange={handleChange}
                required
                placeholder="الاسم"
              />
              {errors.name && <p className="text-red-500">{errors.name}</p>}
            </div>
            <div className="form-group text-white">
              <label htmlFor="email">البريد الالكتروني</label>
              <input
                type="email"
                name="email"
                id="email"
                className="p-3 rounded bg-gray-700 border-0 text-white w-full my-2 text-right"
                value={data.email}
                onChange={handleChange}
                required
                placeholder="البريد الالكتروني"
              />
              {errors.email && <p className="text-red-500">{errors.email}</p>}
            </div>
            <div className="form-group text-white">
              <label htmlFor="message">الرسالة</label>
              <textarea
                name="message"
                id="message"
                className="p-3 rounded bg-gray-700 border-0 text-white w-full my-2 text-right"
                value={data.message}
                onChange={handleChange}
                required
                placeholder="ماهي رسالتك"
              ></textarea>
              {errors.message && <p className="text-red-500">{errors.message}</p>}
            </div>
            <button
              className="text-[#fff] bg-gradient-to-r from-[#00F7FF] to-[#0094FF] px-3 py-2 rounded"
              type="submit"
              disabled={processing}
            >
              {processing ? "جار الارسال..." : "ارسال"}
            </button>
          </form>
        </div>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
```

### resources/js/Components/Home/Footer.tsx

```typescript
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className='bg-gradient-to-r from-[#00F7FF] to-[#0094FF]'>
            <div className='mx-auto max-w-screen-xl px-4 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-24'>
                <div className='text-center'>
                    <h2 className='text-3xl font-extrabold text-white sm:text-5xl'>
                        انطلق في رحلتك الابتكارية!
                    </h2>
                    <br />

                    <p className='mx-auto mt-4 max-w-sm text-white'>
                        هل أنت مستعد لتحدي قدراتك والمشاركة في تطوير حلول مبتكرة؟ انضم إلى الهاكاثون وكن جزءًا من تجربة فريدة تجمع بين الإبداع والتكنولوجيا لتحقيق تأثير حقيقي!
                    </p>
                </div>

                <div className='mt-16 border-t text-white border-gray-100 pt-8 sm:flex sm:items-center sm:justify-between lg:mt-24'>

                    <div className='mt-8 flex justify-center items-center gap-6 sm:mt-0 lg:justify-end'>
                        <a href="mailto:m.incubateur.ufas1@gmail.com" className='text-center'>incubateur.ufas1@gmail.com</a>
                    </div>

                    <ul className='mt-8 flex justify-center items-center gap-6 sm:mt-0 lg:justify-end'>
                        <li>
                            <a
                                href='https://www.facebook.com/profile.php?id=100095220097398'
                                rel='noreferrer'
                                target='_blank'
                                className='transition hover:opacity-75'
                            >
                                <span className='sr-only'>Facebook</span>

                                <svg className='h-6 w-6' fill='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
                                    <path
                                        fillRule='evenodd'
                                        d='M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z'
                                        clipRule='evenodd'
                                    />
                                </svg>
                            </a>
                        </li>


                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
```

---

## 3D Canvas Components

### resources/js/Components/Home/canvas/Stars.jsx

```typescript
import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload, Point } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

const Stars = (props) => {
  const ref = useRef();
  const sphere = random.inSphere(new Float32Array(5000), { radius: 1.2 });

  useFrame((state,delta)=>{
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  })
  return (
    <>
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color='#fff'
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>

    </group>
    </>
  );
};

const StarsCanvas = () => {
  return (
    <div className="w-full h-auto absolute inset-0 z-[-1]">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <Stars />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
};

export default StarsCanvas;
```

### resources/js/Components/Home/canvas/Earth.jsx

```typescript
import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Earth = () => {
  const earth = useGLTF("./planet/scene.gltf");

  return (
    <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />
  );
};

const EarthCanvas = () => {
  return (
    <Canvas
      shadows
      frameloop='demand'
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth />

        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
```

### resources/js/Components/Home/canvas/Ball.jsx

```typescript
import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Decal,
  Float,
  OrbitControls,
  Preload,
  useTexture,
} from "@react-three/drei";

import CanvasLoader from "../Loader";

const Ball = (props) => {
  const [decal] = useTexture([props.imgUrl]);

  return (
    <Float speed={1.75} rotationIntensity={2} floatIntensity={2}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 0.05]} />
      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color='#D3D3FF'
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1.1}
          map={decal}
          flatShading
        />
      </mesh>
    </Float>
  );
};

const BallCanvas = ({ icon }) => {
  return (
    <Canvas
      frameloop='demand'
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls enableZoom={false} />
        <Ball imgUrl={icon} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default BallCanvas;
```

### resources/js/Components/Home/canvas/Computers.jsx

```typescript
import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Computers = ({ isMobile }) => {
  const { scene } = useGLTF("./desktop_pc/scene.gltf");

  return (
    <mesh>
      <hemisphereLight intensity={4} groundColor='black' />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight intensity={3} />
      <primitive
        object={scene}
        scale={isMobile ? 0.6 : 0.75}
        position={isMobile ? [0, -3, -1.8] : [0, -3.25, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Add a listener for changes to the screen size
    const mediaQuery = window.matchMedia("(max-width: 500px)");

    // Set the initial value of the `isMobile` state variable
    setIsMobile(mediaQuery.matches);

    // Define a callback function to handle changes to the media query
    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    // Add the callback function as a listener for changes to the media query
    mediaQuery.addEventListener("change", handleMediaQueryChange);

    // Remove the listener when the component is unmounted
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <Canvas
      frameloop='demand'
      shadows
      dpr={[1, 2]}
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
          autoRotate
        />
        <Computers isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
```

### resources/js/Components/Home/canvas/index.js

```typescript
import EarthCanvas from "./Earth";
import BallCanvas from "./Ball";
import ComputersCanvas from "./Computers";
import StarsCanvas from "./Stars";

export { EarthCanvas, BallCanvas, ComputersCanvas, StarsCanvas };
```

### resources/js/Components/Home/Medias.jsx

```typescript
import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";


extend({ OrbitControls });

const SphereShaderMaterial = shaderMaterial(
  {
    u_time: 0,
    u_intensity: 0.01,
    u_move: 500,
  },
  // Vertex Shader
  `
    uniform float u_intensity;
    uniform float u_time;
    uniform float u_move;

    varying vec2 vUv;
    varying float vDisplacement;

    vec4 permute(vec4 x) {
        return mod(((x*34.0)+1.0)*x, 289.0);
    }

    vec4 taylorInvSqrt(vec4 r) {
        return 1.79284291400159 - 0.85373472095314 * r;
    }

    vec3 fade(vec3 t) {
        return t*t*t*(t*(t*6.0-15.0)+10.0);
    }

    float cnoise(vec3 P) {
        vec3 Pi0 = floor(P); // Integer part for indexing
        vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
        Pi0 = mod(Pi0, 289.0);
        Pi1 = mod(Pi1, 289.0);
        vec3 Pf0 = fract(P); // Fractional part for interpolation
        vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
        vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
        vec4 iy = vec4(Pi0.yy, Pi1.yy);
        vec4 iz0 = Pi0.zzzz;
        vec4 iz1 = Pi1.zzzz;

        vec4 ixy = permute(permute(ix) + iy);
        vec4 ixy0 = permute(ixy + iz0);
        vec4 ixy1 = permute(ixy + iz1);

        vec4 gx0 = ixy0 / 7.0;
        vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
        gx0 = fract(gx0);
        vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
        vec4 sz0 = step(gz0, vec4(0.0));
        gx0 -= sz0 * (step(0.0, gx0) - 0.5);
        gy0 -= sz0 * (step(0.0, gy0) - 0.5);

        vec4 gx1 = ixy1 / 7.0;
        vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
        gx1 = fract(gx1);
        vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
        vec4 sz1 = step(gz1, vec4(0.0));
        gx1 -= sz1 * (step(0.0, gx1) - 0.5);
        gy1 -= sz1 * (step(0.0, gy1) - 0.5);

        vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
        vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
        vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
        vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
        vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
        vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
        vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
        vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

        vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
        g000 *= norm0.x;
        g010 *= norm0.y;
        g100 *= norm0.z;
        g110 *= norm0.w;
        vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
        g001 *= norm1.x;
        g011 *= norm1.y;
        g101 *= norm1.z;
        g111 *= norm1.w;

        float n000 = dot(g000, Pf0);
        float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
        float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
        float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
        float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
        float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
        float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
        float n111 = dot(g111, Pf1);

        vec3 fade_xyz = fade(Pf0);
        vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
        vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
        float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
        return 2.2 * n_xyz;
    }

    void main() {
        vUv = uv;
        vDisplacement = cnoise(position + vec3(2.0 * u_time));
        vec3 newPosition = position + normal * (u_intensity + (u_move * 0.001) * vDisplacement);
        vec4 modelPosition = modelMatrix * vec4(newPosition, 1.0);
        vec4 viewPosition = viewMatrix * modelPosition;
        vec4 projectedPosition = projectionMatrix * viewPosition;
        gl_Position = projectedPosition;
    }
  `,
  // Fragment Shader
  `
    uniform float u_intensity;
    uniform float u_move;
    uniform float u_time;

    varying vec2 vUv;
    varying float vDisplacement;
    void main() {
        float distort = 2.0 * vDisplacement * u_intensity + max(min(u_move * 0.0005, 0.0005), .001) * sin(vUv.y * 10.0 + u_time);
        vec3 color = vec3(0.349,0.294,0.627);
        gl_FragColor = vec4(color, 1.0);
    }
  `
);

const Sphere = () => {
  const ref = useRef();
  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_intensity: { value: 0.01 },
      u_move: { value: 500 },
    }),
    []
  );

  useFrame((state) => {
    const { clock } = state;
    ref.current.uniforms.u_time.value = clock.getElapsedTime();
  });

  return (
    <mesh>
      <sphereBufferGeometry args={[1, 128, 128]} />
      <primitive
        ref={ref}
        object={SphereShaderMaterial}
        attach="material"
        uniforms={uniforms}
        side={THREE.DoubleSide}
        wireframe
      />
    </mesh>
  );
};

const Scene = () => {
  const controls = useRef();

  useEffect(() => {
    if (controls.current) {
      controls.current.enableZoom = false;
      controls.current.enableRotate = false;
    }
  }, []);

  return (
    <Canvas
      style={{ width: '100vw', height: '100vh' }}
      camera={{ position: [0, 0, 2.5], fov: 75 }}
    >
      <Sphere />
      <orbitControls ref={controls} />
    </Canvas>
  );
};

export default Scene;
```

---

## AI Components

### resources/js/Components/Ai/ChatHistory.tsx

```typescript
import React from "react";

interface ChatMessage {
  type: 'user' | 'bot';
  message: string;
}

interface ChatHistoryProps {
  chatHistory: ChatMessage[];
}

const ChatHistory: React.FC<ChatHistoryProps> = ({ chatHistory }) => {
  return (
    <div className="space-y-4">
      {chatHistory.map((chat, index) => (
        <div
          key={index}
          className={`p-4 rounded-lg ${
            chat.type === "user"
              ? "bg-blue-600 text-white text-right"
              : "bg-gray-700 text-white text-right"
          }`}
        >
          <div className="font-bold mb-2">
            {chat.type === "user" ? "أنت" : "الذكاء الاصطناعي"}
          </div>
          <div className="whitespace-pre-wrap">{chat.message}</div>
        </div>
      ))}
    </div>
  );
};

export default ChatHistory;
```

### resources/js/Components/Ai/Loading.tsx

```typescript
import React from "react";

interface LoadingProps {
  isLoading: boolean;
}

const Loading: React.FC<LoadingProps> = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <div className="flex justify-center items-center mt-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00F7FF]"></div>
      <span className="mr-2 text-white">جاري التحميل...</span>
    </div>
  );
};

export default Loading;
```

---

## Constants & Types

### resources/js/constants/index.ts

```typescript
import {
    fb,
    instagram,
    appDev,
    frontEnd,
    rz,
    sesc,
    agtec,
    incub,
    univ,
    encu,
    competition,
    winners,
    auth,
    ai,
    challenge,
} from "../assets";

// Define types for each entity

interface Media {
    name: string;
    icon: string;
}

interface NavLink {
    id: string;
    title: string;
    link: string;
}

interface Service {
    title: string;
    icon: string;
}

interface Technology {
    name: string;
    icon: string;
}

interface Experience {
    title: string;
    company_name: string;
    icon: string;
    iconBg: string;
    points: string[];
}

interface Testimonial {
    testimonial: string;
    name: string;
    designation: string;
    company: string;
    image: string;
}

interface ProjectTag {
    name: string;
    color: string;
}

interface Project {
    name: string;
    description: string;
    tags: ProjectTag[];
    image: string;
    source_code_link: string;
}

// Define data using the types

const media: Media[] = [
    {
        name: "fb",
        icon: fb,
    },
    {
        name: "instagram",
        icon: instagram,
    },
];

export const navLinks: NavLink[] = [
    {
        id: "Home",
        title: "الرئيسية",
        link: "welcome",
    },
    {
        id: "Ai",
        title: "دردشة مع الذكاء الاصطناعي",
        link: "ai",
    },

    // {
    //   id: "challenge",
    //   title: "Challenge",
    //   link: "challenge",
    // }
];

const technologies: Technology[] = [
    {
        name: "sesc",
        icon: sesc,
    },
    {
        name: "encu",
        icon: encu,
    },
    {
        name: "Ag-Tec",
        icon: agtec,
    },
    {
        name: "RZ-tech",
        icon: rz,
    },
    {
        name: "incubateur",
        icon: incub,
    },
    {
        name: "UFAS1",
        icon: univ,
    },
];
const experiences: Experience[] = [
    // المسار الأول: الذكاء الاصطناعي لحلول رقمية مبتكرة
    {
        title: "الذكاء الاصطناعي لحلول رقمية مبتكرة",
        company_name: "المسار الأول",
        icon: frontEnd,
        iconBg: "#383E56",
        points: [
            "تطوير تطبيقات أو مواقع تعتمد على الذكاء الاصطناعي لحل مشكلات مجتمعية.",
            "تصميم واجهات مستخدم سهلة الاستخدام مع دمج الذكاء الاصطناعي.",
            "التركيز على الابتكار والتأثير الإيجابي على المجتمع.",
        ],
    },
    {
        title: "التحديات ومعايير التقييم",
        company_name: "المسار الأول",
        icon: appDev,
        iconBg: "#383E56",
        points: [
            "تحديد فكرة مبتكرة قابلة للتطبيق.",
            "تصميم واجهة مستخدم سلسة وسهلة الاستخدام.",
            "معايير التقييم: الابتكار، التأثير، تجربة المستخدم، والكفاءة التقنية.",
        ],
    },
];
const experiencesnd: Experience[] = [
    // المسار الثاني: ريادة الأعمال الرقمية ونماذج الأعمال
    {
        title: "ريادة الأعمال الرقمية ونماذج الأعمال",
        company_name: "المسار الثاني",
        icon: ai,
        iconBg: "#E6DEDD",
        points: [
            "بناء نموذج عمل رقمي متكامل لمشاريع الذكاء الاصطناعي.",
            "تحليل السوق والمنافسين لتحديد فرص النجاح.",
            "وضع استراتيجيات تسويقية مبتكرة لجذب المستخدمين.",
        ],
    },
    {
        title: "التحديات ومعايير التقييم",
        company_name: "المسار الثاني",
        icon: challenge,
        iconBg: "#E6DEDD",
        points: [
            "تطوير نموذج عمل يحدد الإيرادات والقيمة المضافة.",
            "إجراء تحليل للسوق وتحديد الفئة المستهدفة.",
            "معايير التقييم: الابتكار في النموذج، قابلية التنفيذ، واستراتيجية التسويق.",
        ],
    },
];

const testimonials: Testimonial[] = [
    {
        testimonial:
            "فترة التسجيل في الهاكثون من 6 فيفري إلى 15 فيفري 2025 أونلاين.",
        name: "المرحلة الأولى: فترة التسجيل",
        designation: "Public Health Advisor",
        company: "World Health Organization",
        image: auth,
    },
    {
        name: "المرحلة الثانية: المسابقة",
        testimonial: "المسابقة حضوري يوم 26 فيفري 2025 لمدة 8 ساعات.",
        designation: "Founder",
        company: "Global Education Fund",
        image: competition,
    },
    {
        name: "المرحلة الثالثة: عرض المشاريع",
        testimonial:
            "في اليوم الثاني، يتم عرض المشاريع أمام لجنة التحكيم لمدة 10 دقائق لكل فريق، ثم يتم انتقاء أفضل 3 مشاريع لكل مسار.",
        designation: "Environmental Scientist",
        company: "Green Earth Initiative",
        image: winners,
    },
];

// Export the data

export { technologies, experiences, experiencesnd, testimonials, media };
```

### resources/js/styles.ts

```typescript
const styles = {
    paddingX: "sm:px-16 px-6",
    paddingY: "sm:py-16 py-6",
    padding: "sm:px-16 px-6 sm:py-16 py-10",

    heroHeadText:
        "font-black text-white lg:text-[80px] sm:text-[60px] xs:text-[50px] text-[40px] lg:leading-[98px] mt-2",
    heroSubText:
        "text-[#dfd9ff] font-medium lg:text-[30px] sm:text-[26px] xs:text-[20px] text-[16px] lg:leading-[40px]",

    sectionHeadText:
        "text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]",
    sectionSubText:
        "sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider",
};

export { styles };
```

### resources/js/utils/motion.ts

```typescript
export const textVariant = (delay: number) => {
    return {
        hidden: {
            y: -50,
            opacity: 0,
        },
        show: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                duration: 1.25,
                delay: delay,
            },
        },
    };
};

export const fadeIn = (
    direction: string,
    type: string,
    delay: number,
    duration: number,
) => {
    return {
        hidden: {
            x: direction === "left" ? 100 : direction === "right" ? -100 : 0,
            y: direction === "up" ? 100 : direction === "down" ? -100 : 0,
            opacity: 0,
        },
        show: {
            x: 0,
            y: 0,
            opacity: 1,
            transition: {
                type: type,
                delay: delay,
                duration: duration,
                ease: "easeOut",
            },
        },
    };
};

export const zoomIn = (delay: number, duration: number) => {
    return {
        hidden: {
            scale: 0,
            opacity: 0,
        },
        show: {
            scale: 1,
            opacity: 1,
            transition: {
                type: "tween",
                delay: delay,
                duration: duration,
                ease: "easeOut",
            },
        },
    };
};

export const slideIn = (
    direction: string,
    type: string,
    delay: number,
    duration: number,
) => {
    return {
        hidden: {
            x:
                direction === "left"
                    ? "-100%"
                    : direction === "right"
                      ? "100%"
                      : 0,
            y: direction === "up" ? "100%" : direction === "down" ? "-100%" : 0,
        },
        show: {
            x: 0,
            y: 0,
            transition: {
                type: type,
                delay: delay,
                duration: duration,
                ease: "easeOut",
            },
        },
    };
};

export const staggerContainer = (
    staggerChildren?: number,
    delayChildren?: number,
) => {
    return {
        hidden: {},
        show: {
            transition: {
                staggerChildren: staggerChildren,
                delayChildren: delayChildren || 0,
            },
        },
    };
};
```

### resources/js/hoc/SectionWrapper.tsx

```typescript
import { motion } from "framer-motion";

import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

const StarWrapper = (Component: React.FC, idName: string | undefined) =>
  function HOC() {
    return (
      <motion.section
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.25 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <span className='hash-span' id={idName}>
          &nbsp;
        </span>

        <Component />
      </motion.section>
    );
  };

export default StarWrapper;
```

### resources/js/hoc/index.js

```typescript
import SectionWrapper from "./SectionWrapper";

export { SectionWrapper };
```

---

## Home Components Index

### resources/js/Components/Home/index.js

```typescript
import Hero from "./Hero";
import Navbar from "./Navbar";
import About from "./About";
import Tech from "./Tech";
import Experience from "./Experience";
import Works from "./Works";
import Feedbacks from "./Feedbacks";
import Contact from "./Contact";
import Footer from "./Footer";

export {
    Hero,
    Navbar,
    About,
    Tech,
    Experience,
    Works,
    Feedbacks,
    Contact,
    Footer,
};
```

---

## Loader Component

### resources/js/Components/Home/Loader.jsx

```typescript
import { Html, useProgress } from "@react-three/drei";

const CanvasLoader = () => {
  const { progress } = useProgress();
  return (
    <Html
      as='div'
      center
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <span className='canvas-loader'></span>
      <p
        style={{
          fontSize: 14,
          color: "#F1F1F1",
          fontWeight: 800,
          marginTop: 40,
        }}
      >
        {progress.toFixed(2)}%
      </p>
    </Html>
  );
};

export default CanvasLoader;
```

---

## Assets Index

### resources/js/assets/index.js

```typescript
import hackathonLogo from "./hackathonLogo.png";
import menu from "./menu.svg";
import close from "./close.svg";
import fb from "./fb.png";
import instagram from "./instagram.png";
import appDev from "./appDev.png";
import frontEnd from "./frontEnd.png";
import rz from "./rz.png";
import sesc from "./sesc.png";
import agtec from "./agtec.png";
import incub from "./incub.png";
import univ from "./univ.png";
import encu from "./encu.png";
import competition from "./competition.jpg";
import winners from "./winners.jpg";
import auth from "./auth.jpg";
import ai from "./ai-buisiness.jpg";
import challenge from "./challenge.jpg";

export {
    hackathonLogo,
    menu,
    close,
    fb,
    instagram,
    appDev,
    frontEnd,
    rz,
    sesc,
    agtec,
    incub,
    univ,
    encu,
    competition,
    winners,
    auth,
    ai,
    challenge,
};
```

---

## Types

### resources/js/types/index.ts

```typescript
export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    user_type: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
};
```

---

## Bootstrap

### resources/js/bootstrap.ts

```typescript
import axios from "axios";
window.axios = axios;

window.axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";
```

---

## CSS Styles

### resources/css/app.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
    :root {
        --background: 0 0% 100%;
        --foreground: 222.2 84% 4.9%;
        --card: 0 0% 100%;
        --card-foreground: 222.2 84% 4.9%;
        --popover: 0 0% 100%;
        --popover-foreground: 222.2 84% 4.9%;
        --primary: 222.2 47.4% 11.2%;
        --primary-foreground: 210 40% 98%;
        --secondary: 210 40% 96.1%;
        --secondary-foreground: 222.2 47.4% 11.2%;
        --muted: 210 40% 96.1%;
        --muted-foreground: 215.4 16.3% 46.9%;
        --accent: 210 40% 96.1%;
        --accent-foreground: 222.2 47.4% 11.2%;
        --destructive: 0 84.2% 60.2%;
        --destructive-foreground: 210 40% 98%;
        --border: 214.3 31.8% 91.4%;
        --input: 214.3 31.8% 91.4%;
        --ring: 222.2 84% 4.9%;
        --radius: 0.5rem;
    }

    .dark {
        --background: 222.2 84% 4.9%;
        --foreground: 210 40% 98%;
        --card: 222.2 84% 4.9%;
        --card-foreground: 210 40% 98%;
        --popover: 222.2 84% 4.9%;
        --popover-foreground: 210 40% 98%;
        --primary: 210 40% 98%;
        --primary-foreground: 222.2 47.4% 11.2%;
        --secondary: 217.2 32.6% 17.5%;
        --secondary-foreground: 210 40% 98%;
        --muted: 217.2 32.6% 17.5%;
        --muted-foreground: 215 20.2% 65.1%;
        --accent: 217.2 32.6% 17.5%;
        --accent-foreground: 210 40% 98%;
        --destructive: 0 62.8% 30.6%;
        --destructive-foreground: 210 40% 98%;
        --border: 217.2 32.6% 17.5%;
        --input: 217.2 32.6% 17.5%;
        --ring: 212.7 26.8% 83.9%;
    }
}

@layer base {
    * {
        @apply border-border;
    }
    body {
        @apply bg-background text-foreground;
    }
}

/* Custom scrollbar */
::-webkit-scrollbar {
    width: 8px;
    height: 8px;
}

::-webkit-scrollbar-track {
    background: #1d1836;
}

::-webkit-scrollbar-thumb {
    background: #00f7ff;
    border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
    background: #0094ff;
}

/* Canvas loader */
.canvas-loader {
    border: 4px solid #f3f3f3;
    border-top: 4px solid #00f7ff;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}

/* Blue gradient */
.blue-gradient {
    background: linear-gradient(180deg, #00f7ff 0%, #0094ff 100%);
}

/* Green pink gradient */
.green-pink-gradient {
    background: linear-gradient(90.13deg, #00f7ff 1.9%, #0094ff 97.5%);
}

/* Hash span */
.hash-span {
    margin-top: -100px;
    padding-bottom: 100px;
    display: block;
}
```

---

## Summary

This master file contains all the React UI components for the Hackathon Laravel application. The application features:

### Key Features:

1. **3D Visualizations** - Three.js powered Earth, Computers, Stars, and Ball canvas components
2. **AI Integration** - Google Gemini AI chat interface for project idea generation
3. **Responsive Design** - Mobile-first approach with Tailwind CSS
4. **Arabic RTL Support** - Full right-to-left Arabic language support
5. **Smooth Animations** - Framer Motion animations throughout
6. **Modern UI** - shadcn/ui components with custom styling

### Tech Stack:

- **Frontend**: React 18, TypeScript, Inertia.js
- **3D Graphics**: React Three Fiber, Three.js
- **UI Components**: shadcn/ui, Radix UI
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Component Structure:

- **Pages**: Welcome (Home), IdeaAi (AI Chat)
- **Layouts**: HomeLayout
- **Home Components**: Navbar, Hero, About, Experience, Tech, Works, Feedbacks, Contact, Footer
- **3D Canvas**: Earth, Computers, Stars, Ball
- **AI Components**: ChatHistory, Loading
- **Utilities**: Constants, Styles, Motion utilities, HOC wrappers

```

```

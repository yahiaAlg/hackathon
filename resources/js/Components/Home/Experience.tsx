import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "@/styles";
import { experiences } from "@/constants";
import { experiencesnd } from "@/constants";
import { SectionWrapper } from "@/hoc";
import { textVariant } from "@/utils/motion";

// Define the types for the experience object
interface Experience {
  title: string;
  company_name: string;
  icon: string;
  iconBg: string;
  
  points: string[];
}

// Define the props type for ExperienceCard
interface ExperienceCardProps {
  experience: Experience;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "#1d1836",
        color: "#fff",
      }}
      contentArrowStyle={{ borderRight: "7px solid  #fff" }}
      
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
          <img
            src={experience.icon}
            alt={experience.company_name}
            className="w-[60%] h-[60%] object-contain"
          />
        </div>
      }
    >
      <div className="text-right">
        <h3 className="text-white text-[24px] font-bold text-right">{experience.title}</h3>
        <p className="text-secondary text-[16px] font-semibold" style={{ margin: 0 }}>
          {experience.company_name}
        </p>
      </div>

      <ul className="mt-5 list-none space-y-2 text-right">
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="text-white-100 text-[14px] tracking-wider"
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
      {/* Provide a delay value when calling textVariant */}
      <motion.div variants={textVariant(0.1)}>
        <p className={`sm:text-[18px] text-[14px] text-light uppercase tracking-wider text-center`}>كيف تسير المسابقة؟</p>
        <h2 className={`text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] text-center`}>مسارات الهاكثون </h2>
      </motion.div>

      <div className="mt-20 flex flex-col">
        <h1 className="text-white font-bold text-4xl text-center my-5">المسار الأول</h1><br />

        <VerticalTimeline>
          {experiences.map((experience, index) => (
            <ExperienceCard key={`experience-${index}`} experience={experience} />
          ))}
        </VerticalTimeline>
        <h1 className="text-white font-bold text-4xl text-center my-5">المسار الثاني</h1><br />
        <VerticalTimeline>
          {experiencesnd.map((experience, index) => (
            <ExperienceCard key={`experience-${index}`} experience={experience} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");

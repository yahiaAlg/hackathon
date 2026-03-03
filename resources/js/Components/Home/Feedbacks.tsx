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

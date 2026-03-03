import React from 'react';
import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';
import { styles } from '@/styles';
import { fadeIn, textVariant } from '@/utils/motion';
import { FaTrophy, FaChalkboardTeacher, FaLightbulb } from "react-icons/fa";
import { SectionWrapper } from '@/hoc';

const About: React.FC = () => {
  return (
    <section className="relative mt-12 flex flex-col py-10 px-10 text-center">
      {/* Gradient background at the top */}
      <div className="absolute top-0 left-0 right-0 h-[19rem] bg-gradient-to-t from-whiter to-transparent z-[-1]"></div>

      <div className="z-10 mt-[5rem] md:mt-0">
        <motion.div variants={textVariant(0.5)}>
          <p className={`${styles.sectionSubText} text-right`}>ماهو هذا الهاكثون؟</p>
          <h2 className="text-white font-black md:text-[60px] text-right sm:text-[50px] xs:text-[40px] text-[30px]">طبيعة النشاط</h2>
        </motion.div>

        <motion.p
          variants={fadeIn('up', 'tween', 0.1, 1)}
          className="mt-4 text-2xl leading-[40px] text-right text-secondary"
        >
          تنظم حاضنة فرحات عباس بجامعة سطيف 1 بالتعاون مع وحدة أبحاث التصنيع الإضافي سطيف هاكثون الهندسة العكسية — النسخة الأولى، ويربط الجامعة بالقطاع الصناعي من خلال تحدٍّ واقعي يجمع بين التحليل التقني والرؤية الاقتصادية. يهدف الحدث إلى حشد مهارات الطلبة المبتكرين وطلبة الدكتوراه حول مشكلة صناعية حقيقية وفق منهجية الهندسة العكسية، التي تقوم على تفكيك منتج قائم وفهم بنيته ووظائفه، ثم إعادة تصميمه أو تحسينه بما يجعله أكثر كفاءة، أقل تكلفة، وأكثر قابلية للتصنيع المحلي.
        </motion.p>

        <div className="mt-20 flex flex-wrap justify-center gap-10">
          <Tilt options={{ max: 45, scale: 1.2, speed: 750 }}>
            <motion.div
              variants={fadeIn('right', 'spring', 0.5 * 1, 0.75)}
              className="w-full border-0 p-[1px] rounded-[20px] shadow-xl"
            >
              <div className="bg-tertiary text-white border border-purple-500 rounded-[20px] py-5 px-12 w-[250px] h-[280px] flex justify-evenly items-center flex-col">
                <FaLightbulb size={82} />
                <h3 className="font-bold text-center">تعزيز الكفاءات الوطنية</h3>
              </div>
            </motion.div>
          </Tilt>

          <Tilt options={{ max: 45, scale: 1.2, speed: 750 }}>
            <motion.div
              variants={fadeIn('right', 'spring', 0.5 * 2, 0.75)}
              className="w-full border-0 p-[1px] rounded-[20px] shadow-xl"
            >
              <div className="bg-tertiary text-white border border-purple-500 rounded-[20px] py-5 px-12 w-[250px] h-[280px] flex justify-evenly items-center flex-col">
                <FaChalkboardTeacher size={82} />
                <h3 className="font-bold text-center">الابتكار الصناعي المحلي</h3>
              </div>
            </motion.div>
          </Tilt>

          <Tilt options={{ max: 45, scale: 1.2, speed: 750 }}>
            <motion.div
              variants={fadeIn('right', 'spring', 0.5 * 3, 0.75)}
              className="w-full border-0 p-[1px] rounded-[20px] shadow-xl"
            >
              <div className="bg-tertiary text-white border border-purple-500 rounded-[20px] py-5 px-12 w-[250px] h-[280px] flex justify-evenly items-center flex-col">
                <FaTrophy size={82} />
                <h3 className="font-bold text-center">العمل التعاوني متعدد التخصصات</h3>
              </div>
            </motion.div>
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default SectionWrapper(About, 'about');

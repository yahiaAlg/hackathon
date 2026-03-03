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

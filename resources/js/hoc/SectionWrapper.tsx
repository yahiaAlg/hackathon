import { motion, Variants } from "framer-motion";
import { styles } from "@/styles";
import { staggerContainer } from "@/utils/motion";
import React from "react";

// Define types for the HOC
type StarWrapperProps = {
  idName: string;
};

// Define the type for the component prop
type ComponentType = React.ComponentType;

// Define the HOC
const StarWrapper = (Component: ComponentType, idName: string) => {
  const HOC: React.FC = () => {
    return (
      <motion.section
        variants={staggerContainer(0.5, 0.2) as Variants} // Provide arguments here
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <span className="hash-span" id={idName}>
          &nbsp;
        </span>

        <Component />
      </motion.section>
    );
  };

  return HOC;
};

export default StarWrapper;

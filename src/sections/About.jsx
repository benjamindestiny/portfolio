import { about } from "../constants";
import TitleHeader from "../components/TitleHeader";
import { motion } from "framer-motion";

// Variants for staggered animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25, // delay between each child
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <div>
      <section
        id="about"
        className="flex-center md:mt-40 mt-20 section-padding xl:px-0"
      >
        <div className="w-full h-full md:px-20 px-5">
          {/* Title with emoji */}
          <TitleHeader sub="ℹ️ About Bright" />

          {/* Description Box with staggered animation */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mt-10 bg-gradient-to-br from-[#1f1f1f] to-[#151515] border border-gray-700 rounded-2xl shadow-2xl p-8 md:p-12 max-w-4xl mx-auto backdrop-blur-sm"
          >
            <motion.div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              {about.map((item, index) => (
                <motion.p
                  key={index}
                  variants={itemVariants}
                  className="hover:text-white transition-colors duration-300"
                >
                  {item.desc}
                </motion.p>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;

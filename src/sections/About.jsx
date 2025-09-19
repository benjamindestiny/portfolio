import { about } from "../constants";
import TitleHeader from "../components/TitleHeader";

const About = () => {
  return (
    <div>
      <section
        id="about"
        className="flex-center md:mt-40 mt-20 section-padding xl:px-0"
      >
        <div className="w-full h-full md:px-20 px-5">
          {/* Title with emoji */}
          <TitleHeader title={about.title} sub={`ℹ️ ${about.title}`} />

          {/* Description */}
          <p className="mt-6 text-gray-300 text-lg leading-relaxed max-w-3xl">
            {about.desc}
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;

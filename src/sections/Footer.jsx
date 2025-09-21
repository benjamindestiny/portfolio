import { FaGithub, FaXTwitter, FaLinkedin } from "react-icons/fa6";

const socials = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    link: "https://github.com/benjamindestiny",
  },
  {
    name: "X",
    icon: <FaXTwitter />,
    link: "https://x.com/BenjaminD_000",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/benjamin-destiny-a90881344",
  },
];

const Footer = () => {
  return (
    <footer className="footer bg-[#0f0f0f] border-t border-gray-800 py-6">
      <div className="footer-container flex flex-col md:flex-row justify-between items-center gap-6 px-6">
        {/* Social Icons */}
        <div className="flex gap-6 text-2xl text-gray-400">
          {socials.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-300"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Benjamin Destiny Bright
        </p>
      </div>
    </footer>
  );
};

export default Footer;

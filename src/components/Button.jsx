/**
 * Reusable CTA button.
 * - If "href" is provided → acts as a link (download or external).
 * - If "id" is provided → smooth scrolls to section.
 */

const Button = ({ text, className, id, href, download }) => {
  const handleClick = (e) => {
    if (id) {
      e.preventDefault();

      const target = document.getElementById(id);
      if (target) {
        const offset = window.innerHeight * 0.15;
        const top =
          target.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <a
      href={href || "#"}
      onClick={id ? handleClick : undefined}
      download={download} // enables "download" if true
      className={`${className ?? ""} cta-wrapper`}
    >
      <div className="cta-button group">
        <div className="bg-circle" />
        <p className="text">{text}</p>
        <div className="arrow-wrapper">
          <img src="/images/arrow-down.svg" alt="arrow" />
        </div>
      </div>
    </a>
  );
};

export default Button;

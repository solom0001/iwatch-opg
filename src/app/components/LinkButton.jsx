const LinkButton = ({ text, link, styling }) => {
  return (
    <a href={link} className={styling}>
      {text}
    </a>
  );
};

export default LinkButton;

import LinkButton from "./LinkButton";

const TextSection = () => {
  return (
    <div className="text-section">
      <h1>
        <span className="title-buff">The Perfect Moment </span>
        Between Past And Future.
      </h1>

      <LinkButton text="Buy Now" link="#0" styling="buy-butt" />
    </div>
  );
};

export default TextSection;

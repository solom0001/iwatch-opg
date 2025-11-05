import LinkButton from "./LinkButton";

const TextSection = () => {
  return (
    <div className="col-start-1 grid row-span-full grid-cols-subgrid">
      <h1 className="col-start-1 self-center text-[55px] max-w-[19ch]">
        <span className="font-semibold">The Perfect Moment </span>
        Between Past And Future.
      </h1>

      <LinkButton
        text="Buy Now"
        link="#0"
        styling="px-10 py-4 rounded-4xl border-2 col-start-2"
      />
    </div>
  );
};

export default TextSection;

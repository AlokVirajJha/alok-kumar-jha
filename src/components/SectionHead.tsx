import Reveal from "./Reveal";

type Props = {
  index: string;
  title: string;
  lede?: string;
};

export default function SectionHead({ index, title, lede }: Props) {
  return (
    <Reveal className="section-head">
      <span className="label">{index}</span>
      <h2 className="h2">{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </Reveal>
  );
}

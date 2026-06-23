import { type FC } from "react";

interface Props {
  title: string;
  text?: string;
}

const Card: FC<Props> = ({ title, text }) => {
  return (
    <div style={{ border: "1px solid gray" }}>
      <div>{title}</div>
      <div>{text ?? "..."}</div>
    </div>
  );
};

export default Card;

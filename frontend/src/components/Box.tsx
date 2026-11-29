import type { MouseEvent } from "react";

type BoxProps = {
  box: number | null;
  onClick: (event: MouseEvent<HTMLDivElement>) => void;
};

export function Box({ box, onClick }: BoxProps) {
  return (
    <>
      <div onClick={onClick} className="box">
        {box === null ? "" : box === 1 ? "X" : "O"}
      </div>
    </>
  );
}

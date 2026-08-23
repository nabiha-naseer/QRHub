import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

function Card({ children }: Props) {
  return (
    <div className="rounded-2xl border bg-background p-6 shadow-sm">
      {children}
    </div>
  );
}

export { Card };
export default Card;
import { SunHorizonIcon } from "@phosphor-icons/react";
import { Card, Title } from "../../components/atoms";

function Achievement({ className = "", ...children }) {
  return (
    <Card className="h-30 w-60 2 gap-5 p-2 flex flex-row" {...children}>
      <SunHorizonIcon size="50"></SunHorizonIcon>
      <div>
        <Title>Name</Title>
        <p>Description</p>
      </div>
    </Card>
  );
}

export default Achievement;

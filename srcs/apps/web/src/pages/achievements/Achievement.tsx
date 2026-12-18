import { Card } from "../../components/atoms";

function Achievement({ className = "", ...children }) {
  return <Card className="h-20 w-30" {...children} />;
}

export default Achievement;

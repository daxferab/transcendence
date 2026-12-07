import { useTranslation } from "react-i18next";
import { Card } from "../components/atoms";

function Achievements() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center">
      <Card className="w-1/4 min-w-100 max-w-xl">
          <h1 className="block text-center text-5xl">
            {t("achievements.title")}
          </h1>
      </Card>
    </div>
  );
}

export default Achievements;

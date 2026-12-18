import { useTranslation } from "react-i18next";
import { Card, Title } from "../components/atoms";

function Achievements() {
  const { t } = useTranslation();

  return (
    <div className="m-10 min-h-0 flex flex-col gap-10">
      <Title className="text-center text-5xl text-secondary">{t("achievements.title")}</Title>
      <div className="flex flex-wrap overflow-y-auto scrollbar-none justify-center gap-5">
        {Array.from({ length: 44 }, () => (
          <Card className="h-20 w-30" />
        ))}
      </div>
    </div>
  );
}

export default Achievements;

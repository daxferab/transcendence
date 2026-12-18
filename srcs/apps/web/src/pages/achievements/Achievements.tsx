import { useTranslation } from "react-i18next";
import { Title } from "../../components/atoms";
import Achievement from "./Achievement";

function Achievements() {
  const { t } = useTranslation();

  return (
    <div className="m-10 min-h-0 flex flex-col gap-10">
      <Title className="text-5xl text-secondary">{t("achievements.title")}</Title>
      <div className="flex flex-wrap overflow-y-auto scrollbar-none justify-center gap-5">
        {Array.from({ length: 44 }, () => (
          <Achievement />
        ))}
      </div>
    </div>
  );
}

export default Achievements;

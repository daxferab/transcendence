import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Button, Card, Title } from "../components/atoms";

function PageNotFound() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center">
      <Card className="w-1/4 min-w-100 max-w-xl flex flex-col items-center gap-4">
        <Title className="block text-center text-5xl">
          {t("404.notfound")}
        </Title>
        <Link to={"/"}>
          <Button>
            {t("404.return")}
          </Button>
        </Link>
      </Card>
    </div>
  );
}

export default PageNotFound;

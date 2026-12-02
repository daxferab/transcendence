import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

function PageNotFound() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-secondary w-80 rounded-4xl p-8">
        <h1 className="text-xl text-center mb-6 font-extrabold">
          {t("404.notfound")}
        </h1>
        <Link to={"/"}>
          <button className="w-full py-2 bg-accent-500 text-secondary font-bold rounded-2xl">
            {t("404.return")}
          </button>
        </Link>
      </div>
    </div>
  );
}

export default PageNotFound;

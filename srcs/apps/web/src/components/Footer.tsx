import { useTranslation } from "react-i18next";

function Footer()
{
  const { t } = useTranslation();

  return (
    <footer className="flex w-full text-secondary font-bold p-4 justify-center gap-20">
      <a className="cursor-pointer">{t("footer.terms")}</a>
      <a className="cursor-pointer">{t("footer.policy")}</a>
    </footer>
  )
}

export default Footer;

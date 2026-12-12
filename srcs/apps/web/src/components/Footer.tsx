import { useTranslation } from "react-i18next";

function Footer()
{
  const { t } = useTranslation();

  return (
    <footer className="flex w-full text-secondary font-bold p-4 justify-center gap-20">
      <a className="hover:underline">{t("footer.terms")}</a>
      <a className="hover:underline">{t("footer.policy")}</a>
    </footer>
  )
}

export default Footer;

import { useTranslation } from 'react-i18next'
import { Link } from "react-router-dom"

function PageNotFound() {
  const { t } = useTranslation();
  return (
    <div>
      <h1>{ t("404.notfound") }</h1>
      <Link to={"/"}>
        <button>{ t("404.return") }</button>
      </Link>
    </div>
  )
}

export default PageNotFound

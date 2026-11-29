import { useTranslation } from 'react-i18next'

function Achievements() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-primary-200 flex items-center justify-center font-mono">
      <div className="bg-secondary w-80 rounded-4xl p-8">
        <h1 className="text-2xl text-center mb-6 font-extrabold">{t("achievements.title")}</h1>
      </div>
    </div>
  )
}

export default Achievements

import { useTranslation } from "react-i18next";

function Profile() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-secondary w-80 rounded-4xl p-8">
        <h1 className="text-2xl text-center mb-6 font-extrabold">
          {t("profile.title")}
        </h1>
      </div>
    </div>
  );
}

export default Profile;

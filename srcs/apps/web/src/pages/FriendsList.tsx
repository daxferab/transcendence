import { useTranslation } from "react-i18next";

function FriendsList() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-secondary w-80 rounded-4xl p-8">
        <h1 className="text-2xl text-center mb-6 font-extrabold">
          {t("friendslist.title")}
        </h1>
      </div>
    </div>
  );
}

export default FriendsList;

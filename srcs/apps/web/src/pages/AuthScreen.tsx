import { useTranslation } from "react-i18next";
import Button from "../components/Button";

function AuthScreen() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-secondary w-80 rounded-4xl p-8">
        <h1 className="text-2xl text-center mb-6 font-extrabold">
          {t("app.name")}
        </h1>
        <form className="space-y-4">
          <input
            type="text"
            placeholder={t("auth.email")}
            className="w-full px-3 py-2 rounded"
          />
          <input
            type="password"
            placeholder={t("auth.password")}
            className="w-full px-3 py-2 rounded"
          />
          <button
            type="submit"
            className="w-full py-2 bg-accent-500 text-secondary font-bold rounded-2xl"
          >
            {t("auth.login.submit")}
          </button>
          <Button variant="orange" onClick={() => alert("hey")}>
            Click me!
          </Button>
        </form>
      </div>
    </div>
  );
}

export default AuthScreen;

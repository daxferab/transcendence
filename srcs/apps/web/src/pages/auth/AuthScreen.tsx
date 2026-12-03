import { useTranslation } from "react-i18next";
import Title from "../../components/Title";
import Button from "../../components/Button";
import { useState } from "react";

import { isValidEmail, isValidPassword } from "./validators";

function AuthScreen() {
  const { t } = useTranslation();

  // Email and password validation
  const [email, setEmail] = useState('');  
  const emailError = email !== '' && !isValidEmail(email) ? 'Invalid email' : '';
  
  const [password, setPassword] = useState('');  
  const passwordError = password !== '' && !isValidPassword(password) ? 'Invalid password' : '';
 
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-secondary w-80 rounded-4xl p-8">
        <Title>{t("app.name")}</Title>
        <form className="space-y-4">
          <input
            type="email"
            placeholder={t("auth.email")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full px-3 py-2 rounded`}
          />
          {emailError && <p className="text-accent-500 text-sm">{emailError}</p>}
          <input
            type="password"
            placeholder={t("auth.password")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full px-3 py-2 rounded`}
          />
          {passwordError && <p className="text-accent-500 text-sm">{passwordError}</p>}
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

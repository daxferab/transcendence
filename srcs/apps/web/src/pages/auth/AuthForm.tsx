import { useTranslation } from "react-i18next";
import { useState } from "react";

import { isValidEmail, isValidPassword } from "./validators";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr";
import Button from "../../components/Button";
import Title from "../../components/Title";
import Input from "../../components/Input";
import Card from "../../components/Card";

function AuthForm()
{
  const { t } = useTranslation();

  // Log in / Register mode
  const [mode, setMode] = useState("login");
  const isRegister = mode == "register";

  // Email and password validation
  const [email, setEmail] = useState("");
  const emailError = email !== "" && !isValidEmail(email) ? "Invalid email" : "";

  const [password, setPassword] = useState("");
  const passwordError = password !== "" && !isValidPassword(password) ? "Invalid password" : "";

  return (
    <Card className="w-1/4 min-w-100">
      <Title className="block text-center text-5xl">{t("app.name")}</Title>
      <form className="space-y-4">
        <Button type="button" onClick={() => setMode(isRegister ? "login" : "register")}>Switch</Button>
        {isRegister && <Input type="text" placeholder={t("auth.username")} />}
        <Input type="email" placeholder={t("auth.email")} value={email} onChange={(e) => setEmail(e.target.value)} />
        {emailError && <p className="text-accent-500 text-sm">{emailError}</p>}
        <Input type="password" placeholder={t("auth.password")} value={password} onChange={(e) => setPassword(e.target.value)} />
        {passwordError && <p className="text-accent-500 text-sm">{passwordError}</p>}
        {isRegister && <Input type="password" placeholder={t("auth.repeatpassword")} />}
        <Button type="submit" className="w-full">{isRegister ? t("auth.register.submit") : t("auth.login.submit")}</Button>
        <p className="block text-center"> - {t("auth.or")} - </p>
        <Button variant="black" className="">
          <GithubLogoIcon size="25"/>
        </Button>
      </form>
    </Card>
  )
}

export default AuthForm;

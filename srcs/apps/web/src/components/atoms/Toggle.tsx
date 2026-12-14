import { useTranslation } from "react-i18next";

import { Button } from ".";

interface ToggleProps {
  className?: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

function Toggle({ className = "", value, onChange, ...children }: ToggleProps) {

  const { t } = useTranslation();

  return (
    <div className="rounded-full bg-primary-200 p-1" {...children}>
      <span>
        <Button type="button" variant={value ? "black" : "orange"} className="m-1" onClick={() => onChange(false)}>
          {t("toggle.login")}
        </Button>
        <Button type="button" variant={value ? "orange" : "black"} className="m-1" onClick={() => onChange(true)}>
          {t("toggle.register")}
        </Button>
      </span>
    </div>
  );
}

export default Toggle;

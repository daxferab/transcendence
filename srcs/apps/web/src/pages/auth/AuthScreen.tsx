import AuthForm from "./AuthForm";
import Footer from "../../components/Footer";

function AuthScreen() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <AuthForm />
      </div>
      <Footer/>
    </div>
  );
}

export default AuthScreen;

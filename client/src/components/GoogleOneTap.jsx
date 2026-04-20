import { useGoogleOneTapLogin } from "@react-oauth/google";
import { decodeJwt } from "jose";
import axios from "axios";
import { useAuth } from "../contexts/AuthContexts";

const GoogleOneTapLogin = () => {
  const { user, token, login } = useAuth();
  const isLoggedIn = !!user && !!token;

  useGoogleOneTapLogin({
    onSuccess: (credentialResponse) => {
      if (isLoggedIn) return;

      const payload = decodeJwt(credentialResponse.credential);

      const userToSave = {
        name: payload.name,
        email: payload.email,
        picture: payload.picture,
        google_id: payload.sub,
      };

      console.log("User Info:", userToSave);

      axios
        .post("http://localhost:5158/api/auth/googleLogin", userToSave)
        .then((response) => {
          login(response.data.user, response.data.token);
        })
        .catch((error) => {
          console.error("Error saving user:", error);
        });
    },
    onError: () => {
      console.log("One Tap Login Failed");
    },
  });

  return null;
};

export default GoogleOneTapLogin;

import users from "../../mocks/users.json";
import { DEMO_CREDENTIALS } from "../../constants/auth";

const authService = {
  login: async (email: string, password: string) => {
    if (
      email === DEMO_CREDENTIALS.email &&
      password === DEMO_CREDENTIALS.password
    ) {
      const user = users.find((user) => user.email === email);

      if (!user) {
        throw new Error("User not found");
      }

      return {
        user,
        token: "mock-jwt-token",
      };
    }

    throw new Error("Invalid email or password");
  },
};

export default authService;
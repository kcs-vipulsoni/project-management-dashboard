import users from "../../assets/data/users.json";

const login = (email, password) => {
  const user = users.find(
    (user) =>
      user.email === email &&
      user.password === password
  );

  if (!user) {
    return null;
  }

  const { password: _, ...userData } = user;

  return {
    user: userData,
    token: `mock-jwt-token-${user.id}`,
  };
};

export default {
  login
};
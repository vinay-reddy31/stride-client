import api from "@/lib/api";

export async function registerUser({ name, email, password }) {
  const { data } = await api.post("/auth/register", { name, email, password });
  return data;
}

export async function loginUser({ email, password }) {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
}

export async function getMe() {
  const { data } = await api.get("/auth/me");
  return data.user;
}

export async function updateProfile(payload) {
  const { data } = await api.patch("/auth/profile", payload);
  return data.user;
}

export async function changePassword({ currentPassword, newPassword }) {
  const { data } = await api.patch("/auth/password", {
    currentPassword,
    newPassword,
  });
  return data;
}

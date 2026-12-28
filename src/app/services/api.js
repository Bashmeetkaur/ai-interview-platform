const BASE_URL =
  `${process.env.NEXT_PUBLIC_API_URL}/api`;

export const login = async (data) => {

  const res = await fetch(
    `${BASE_URL}/auth/login`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(data),
    }
  );

  return res.json();
};

export const signup = async (data) => {

  const res = await fetch(
    `${BASE_URL}/auth/signup`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(data),
    }
  );

  return res.json();
};

// ==============================
// UPDATED
// Added interviewType
// ==============================

export const startInterview = async (
  role,
  difficulty,
  interviewType,
  token
) => {

    const res = await fetch(
      `${BASE_URL}/interviews/start`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${token}`,
        },

        // ==============================
        // UPDATED
        // Sending interviewType
        // ==============================

        body: JSON.stringify({

          role,

          difficulty,

          interviewType,

        }),
      }
    );

    return res.json();
};

export const submitInterview =
  async (
    id,
    answers,
    token
  ) => {

    const res = await fetch(
      `${BASE_URL}/interviews/${id}/submit`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${token}`,
        },

        body: JSON.stringify({
          answers,
        }),
      }
    );

    return res.json();
};

export const getInterviewHistory =
  async (token) => {

    const res = await fetch(
      `${BASE_URL}/interviews`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

    return res.json();
};

export const saveInterviewProgress =
  async (
    id,
    answers,
    token
  ) => {

    const res = await fetch(
      `${BASE_URL}/interviews/${id}/save`,
      {
        method: "PUT",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${token}`,
        },

        body: JSON.stringify({
          answers,
        }),
      }
    );

    return res.json();
};
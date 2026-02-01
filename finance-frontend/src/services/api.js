const BASE_URL = "http://127.0.0.1:5000";

export const loginUser = async (email, password) => {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return response.json();
};
export const registerUser = async (email, password) => {
  const response = await fetch("http://127.0.0.1:5000/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return response.json();
};

export const addExpense = async (title, amount) => {
  const response = await fetch("http://127.0.0.1:5000/add-expense", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, amount }),
  });

  return response.json();
};

export const getExpenses = async () => {
  const response = await fetch("http://127.0.0.1:5000/expenses");
  return response.json();
};

export const addIncome = async (source, amount) => {
  const response = await fetch("http://127.0.0.1:5000/add-income", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ source, amount }),
  });
  return response.json();
};

export const getIncomes = async () => {
  const response = await fetch("http://127.0.0.1:5000/incomes");
  return response.json();
};

// DELETE EXPENSE
export const deleteExpense = async (id) => {
  const res = await fetch(`http://localhost:5000/delete-expense/${id}`, {
    method: "DELETE",
  });
  return res.json();
};

// DELETE INCOME
export const deleteIncome = async (id) => {
  const res = await fetch(`http://localhost:5000/delete-income/${id}`, {
    method: "DELETE",
  });
  return res.json();
};
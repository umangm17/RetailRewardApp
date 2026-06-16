export const fetchTransactions = async () => {
  const response = await fetch("/transactions.json");

  if (!response.ok) {
    throw new Error("Failed to fetch transactions");
  }

  return await response.json();
};

export const fetchTransactions = async () => {
  try {
    const response = await fetch("/transactions.json");

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    try {
      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid transactions format");
      }

      return data;
    } catch {
      throw new Error("Invalid JSON response");
    }
  } catch (error) {
    throw error;
  }
};

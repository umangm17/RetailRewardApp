import transactions from "../Retail/Data/transactions";

export const fetchTransactions = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(transactions);
    }, 1000);
  });
};

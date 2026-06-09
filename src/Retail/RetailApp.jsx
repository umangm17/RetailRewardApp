import { useEffect, useState } from "react";
import "./RetailApp.css";

import MonthlyRewardsTable from "./Components/MonthlyRewardsTable";
import TotalRewardsTable from "./Components/TotalRewardsTable";
import TransactionsTable from "./Components/TransactionsTable";

import { fetchTransactions } from "../Services/transactionService";

import { getMonthlyRewards, getTotalRewards } from "./Utils/rewardUtils";

function RetailApp() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchTransactions();
        setTransactions(data);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <h2>Loading Transactions...</h2>;
  }

  const monthlyRewards = getMonthlyRewards(transactions);

  const totalRewards = getTotalRewards(transactions);

  return (
    <div className="container">
      <h1>Retail Reward Program</h1>

      <MonthlyRewardsTable data={monthlyRewards} />

      <TotalRewardsTable data={totalRewards} />

      <TransactionsTable data={transactions} />
    </div>
  );
}

export default RetailApp;

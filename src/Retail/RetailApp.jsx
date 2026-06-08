import { useEffect, useState } from "react";
import transactions from "./data";
import "./RetailApp.css";

const calculatePoints = (amount) => {
  let points = 0;

  if (amount > 100) {
    points += (amount - 100) * 2;
    points += 50;
  } else if (amount > 50) {
    points += amount - 50;
  }

  return points;
};

function RetailApp() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setData(transactions);
      setLoading(false);
    }, 1000);
  }, []);

  const rewards = {};

  data.forEach((transaction) => {
    const month = new Date(transaction.date).toLocaleString("default", {
      month: "long",
    });

    const points = calculatePoints(transaction.amount);

    if (!rewards[transaction.customerName]) {
      rewards[transaction.customerName] = {
        total: 0,
        monthly: {},
      };
    }

    rewards[transaction.customerName].monthly[month] =
      (rewards[transaction.customerName].monthly[month] || 0) + points;

    rewards[transaction.customerName].total += points;
  });

  if (loading) {
    return <h2>Loading Transactions...</h2>;
  }

  return (
    <div className="container">
      <h1>Customer Reward Points</h1>

      {Object.keys(rewards).map((customer) => (
        <div className="card" key={customer}>
          <h2>{customer}</h2>

          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Reward Points</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(rewards[customer].monthly).map(
                ([month, points]) => (
                  <tr key={month}>
                    <td>{month}</td>
                    <td>{points}</td>
                  </tr>
                ),
              )}
            </tbody>
          </table>

          <h3>Total Rewards: {rewards[customer].total}</h3>
        </div>
      ))}
    </div>
  );
}

export default RetailApp;

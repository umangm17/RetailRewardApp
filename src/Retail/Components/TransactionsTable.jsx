import { calculateRewardPoints } from "../Utils/rewardUtils";

const TransactionsTable = ({ data }) => {
  return (
    <>
      <h2>Transactions</h2>

      <table>
        <thead>
          <tr>
            <th>Transaction Id</th>
            <th>Customer Name</th>
            <th>Purchase Date</th>
            <th>Product</th>
            <th>Price</th>
            <th>Reward Points</th>
          </tr>
        </thead>

        <tbody>
          {data.map((transaction) => (
            <tr key={transaction.transactionId}>
              <td>{transaction.transactionId}</td>
              <td>{transaction.customerName}</td>
              <td>{transaction.date}</td>
              <td>{transaction.product}</td>
              <td>${transaction.amount}</td>
              <td>{calculateRewardPoints(transaction.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default TransactionsTable;

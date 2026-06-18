const TotalRewardsTable = ({ data }) => {
  return (
    <>
      <h2>Total Rewards</h2>

      <table>
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Total Reward Points</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            // <tr key={item.customerName}>
            <tr key={item.customerId}>
              <td>{item.customerName}</td>
              <td>{item.totalRewardPoints}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default TotalRewardsTable;

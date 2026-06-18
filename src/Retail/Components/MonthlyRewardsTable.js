const MonthlyRewardsTable = ({ data }) => {
  return (
    <>
      <h2>User Monthly Rewards</h2>

      <table>
        <thead>
          <tr>
            <th>Customer Id</th>
            <th>Name</th>
            <th>Month</th>
            <th>Year</th>
            <th>Reward Points</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={`${item.customerId}-${item.month}-${item.year}`}>
              <td>{item.customerId}</td>
              <td>{item.customerName}</td>
              <td>{item.month}</td>
              <td>{item.year}</td>
              <td>{item.rewardPoints}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default MonthlyRewardsTable;

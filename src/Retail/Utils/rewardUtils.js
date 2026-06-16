// Calculate reward points for a transaction
export const calculateRewardPoints = (amount) => {
  const purchaseAmount = Math.floor(amount);

  if (purchaseAmount <= 50) {
    return 0;
  }

  if (purchaseAmount <= 100) {
    return purchaseAmount - 50;
  }

  return 50 + (purchaseAmount - 100) * 2;
};

// Get monthly rewards grouped by customer, month and year
export const getMonthlyRewards = (transactions) => {
  const rewards = transactions.reduce((acc, transaction) => {
    // MM-DD-YYYY format
    const [monthNum, day, year] = transaction.date.split("-");

    const date = new Date(Number(year), Number(monthNum) - 1, Number(day));

    const month = date.toLocaleString("default", {
      month: "long",
    });

    const rewardPoints = calculateRewardPoints(transaction.amount);

    const key = `${transaction.customerId}-${month}-${year}`;

    if (!acc[key]) {
      acc[key] = {
        customerId: transaction.customerId,
        customerName: transaction.customerName,
        month,
        year,
        rewardPoints: 0,
      };
    }

    acc[key].rewardPoints += rewardPoints;

    return acc;
  }, {});

  return Object.values(rewards).sort((a, b) => {
    const dateA = new Date(`${a.month} 1, ${a.year}`);
    const dateB = new Date(`${b.month} 1, ${b.year}`);

    return dateA - dateB;
  });
};

// Get total rewards grouped by customer
export const getTotalRewards = (transactions) => {
  const rewards = transactions.reduce((acc, transaction) => {
    const customerName = transaction.customerName;

    if (!acc[customerName]) {
      acc[customerName] = {
        customerName,
        totalRewardPoints: 0,
      };
    }

    acc[customerName].totalRewardPoints += calculateRewardPoints(
      transaction.amount,
    );

    return acc;
  }, {});

  return Object.values(rewards);
};

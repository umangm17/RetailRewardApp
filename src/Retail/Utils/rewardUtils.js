export const calculateRewardPoints = (amount) => {
  const purchaseAmount = Math.floor(amount);

  if (purchaseAmount <= 50) return 0;

  if (purchaseAmount <= 100) {
    return purchaseAmount - 50;
  }

  return 50 + (purchaseAmount - 100) * 2;
};

export const getMonthlyRewards = (transactions) => {
  const rewards = transactions.reduce((acc, transaction) => {
    const date = new Date(transaction.date);

    const month = date.toLocaleString("default", {
      month: "long",
    });

    const year = date.getFullYear();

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

    acc[key].rewardPoints += calculateRewardPoints(transaction.amount);

    return acc;
  }, {});

  return Object.values(rewards);
};

export const getTotalRewards = (transactions) => {
  const rewards = transactions.reduce((acc, transaction) => {
    const customer = transaction.customerName;

    if (!acc[customer]) {
      acc[customer] = {
        customerName: customer,
        totalRewardPoints: 0,
      };
    }

    acc[customer].totalRewardPoints += calculateRewardPoints(
      transaction.amount,
    );

    return acc;
  }, {});

  return Object.values(rewards);
};

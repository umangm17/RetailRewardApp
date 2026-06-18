const isValidDateFormat = (date) => {
  if (!date || typeof date !== "string") {
    return false;
  }

  return /^\d{2}-\d{2}-\d{4}$/.test(date);
};

export const calculateRewardPoints = (amount) => {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return 0;
  }

  const purchaseAmount = Math.floor(Number(amount));

  if (purchaseAmount <= 50) {
    return 0;
  }

  if (purchaseAmount <= 100) {
    return purchaseAmount - 50;
  }

  return 50 + (purchaseAmount - 100) * 2;
};

export const getMonthlyRewards = (transactions) => {
  const rewards = transactions.reduce((acc, transaction) => {
    if (!isValidDateFormat(transaction.date)) {
      return acc;
    }

    const [monthNum, day, year] = transaction.date.split("-");

    const date = new Date(Number(year), Number(monthNum) - 1, Number(day));

    const month = date.toLocaleString("default", {
      month: "long",
    });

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
    const customerId = transaction.customerId;

    if (!acc[customerId]) {
      acc[customerId] = {
        customerId,
        customerName: transaction.customerName,
        totalRewardPoints: 0,
      };
    }

    acc[customerId].totalRewardPoints += calculateRewardPoints(
      transaction.amount,
    );

    return acc;
  }, {});

  return Object.values(rewards);
};

$(function () {
  // Transacciones simuladas (mock)
  const transactions = [
    { type: 'Depósito', amount: 3000, date: '2024-10-01' },
    { type: 'Transferencia', amount: -1200, date: '2024-10-02' },
    { type: 'Depósito', amount: 2000, date: '2024-10-03' },
  ];

  const $list = $('#transactionsList');

  if (transactions.length === 0) {
    $list.append(`
      <li class="list-group-item text-muted text-center">
        No hay movimientos para mostrar
      </li>
    `);
    return;
  }

  transactions.forEach((tx) => {
    const isNegative = tx.amount < 0;
    const color = isNegative ? 'text-danger' : 'text-success';
    const sign = isNegative ? '-' : '+';

    $list.append(`
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <div>
          <strong>${tx.type}</strong><br>
          <small class="text-muted">${tx.date}</small>
        </div>
        <span class="${color}">
          ${sign}$${Math.abs(tx.amount)}
        </span>
      </li>
    `);
  });
});

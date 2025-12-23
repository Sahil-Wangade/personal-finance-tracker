fetch('http://localhost:3000/transactions')
  .then(res => res.json())
  .then(data => {
    const table = document.getElementById('data');
    data.forEach(txn => {
      table.innerHTML += `
        <tr>
          <td>${txn.category}</td>
          <td>${txn.amount}</td>
          <td>${txn.txn_type}</td>
          <td>${txn.txn_date}</td>
        </tr>
      `;
    });
  });

document.getElementById('txnForm').addEventListener('submit', e => {
  e.preventDefault();

  fetch('http://localhost:3000/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      category_id: category.value,
      amount: amount.value,
      txn_type: type.value,
      txn_date: date.value
    })
  }).then(() => location.reload());
});

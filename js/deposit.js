$(function () {
  $('#depositForm').on('submit', function (e) {
    e.preventDefault();

    const amount = Number($('#amount').val());

    if (!amount || amount <= 0) {
      $('#amount').addClass('is-invalid');
      return;
    }

    let saldoTexto = $('#saldo')
      .text()
      .replace(/[^0-9]/g, '');
    let saldo = Number(saldoTexto);

    const nuevoSaldo = saldo + amount;

    $('#saldo').text(`$${nuevoSaldo}`);

    $('#feedback')
      .removeClass('d-none alert-danger')
      .addClass('alert-success')
      .text('Depósito realizado correctamente.');

    $('#depositForm')[0].reset();
  });
});

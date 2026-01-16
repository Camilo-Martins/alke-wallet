$(function () {
  $('#addContactForm').on('submit', function (e) {
    e.preventDefault();

    const name = $('#contactName').val().trim();
    const account = $('#contactAccount').val().trim();

    $('.form-control').removeClass('is-invalid');

    let isValid = true;

    if (!name) {
      $('#contactName').addClass('is-invalid');
      isValid = false;
    }

    if (!account) {
      $('#contactAccount').addClass('is-invalid');
      isValid = false;
    }

    if (!isValid) return;

    $('#contact').append(`<option value="${name}">${name} - ${account}</option>`);

    $('#contactList').append(`
    <li class="list-group-item d-flex justify-content-between">
      <span>${name}</span>
      <small class="text-muted">${account}</small>
    </li>
  `);

    $('#addContactForm')[0].reset();
  });

  $('#sendForm').on('submit', function (e) {
    e.preventDefault();

    const contact = $('#contact').val();
    const amount = Number($('#amount').val());

    $('.form-control').removeClass('is-invalid');
    $('#feedback').addClass('d-none');

    let isValid = true;

    if (!contact) {
      $('#contact').addClass('is-invalid');
      isValid = false;
    }

    if (!amount || amount <= 0) {
      $('#amount').addClass('is-invalid');
      isValid = false;
    }

    if (!isValid) return;

    let saldoTexto = $('#saldo')
      .text()
      .replace(/[^0-9]/g, '');
    let saldo = Number(saldoTexto);

    if (saldo < amount) {
      showFeedback('danger', 'Saldo insuficiente para realizar la transferencia.');
      return;
    }

    const nuevoSaldo = saldo - amount;
    $('#saldo').text(nuevoSaldo);

    showFeedback('success', `Transferencia enviada a ${contact} por $${amount}.`);

    $('#sendForm')[0].reset();
  });
});

function showFeedback(type, message) {
  $('#feedback')
    .removeClass('d-none alert-success alert-danger')
    .addClass(`alert-${type}`)
    .text(message);
}

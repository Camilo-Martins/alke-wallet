$(function () {
  $('#loginForm').on('submit', function (e) {
    e.preventDefault();

    const email = $('#email').val().trim();
    const password = $('#password').val().trim();

    let isValid = true;

    $('.form-control').removeClass('is-invalid');
    $('#loginFeedback').addClass('d-none');

    if (!email) {
      $('#email').addClass('is-invalid');
      isValid = false;
    }

    if (!password || password.length < 6) {
      $('#password').addClass('is-invalid');
      isValid = false;
    }

    if (!isValid) return;

    $('#loginBtn').prop('disabled', true).text('Verificando...');

    setTimeout(() => {
      if (email === 'admin' && password === '123456') {
        showFeedback('success', 'Inicio de sesión exitoso. Bienvenido.');
        window.location.href = 'menu.html';
      } else {
        showFeedback('danger', 'Credenciales incorrectas. Inténtalo nuevamente.');
      }

      $('#loginBtn').prop('disabled', false).text('Entrar');
    }, 1000);
  });

  function showFeedback(type, message) {
    $('#loginFeedback')
      .removeClass('d-none alert-success alert-danger')
      .addClass(`alert-${type}`)
      .text(message);
  }
});

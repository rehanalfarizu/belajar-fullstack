function validasi(data) {
  const error = {};
  if (!data.email.endsWith("@students.amikom.ac.id")) {
    error.email = "Pakai email kampus (@students.amikom.ac.id).";
  }
  if (data.sandi.length < 8) {
    error.sandi = "Kata sandi minimal 8 karakter.";
  }
  return error;
}

function tampilkanError(form, error) {
  for (const nama of ["email", "sandi"]) {
    const input = form.elements[nama];
    const pesan = document.querySelector(`#${nama}-error`);
    pesan.textContent = error[nama] || "";
    input.setAttribute("aria-invalid", error[nama] ? "true" : "false");
  }
}

const form = document.querySelector("#form-daftar");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const error = validasi(data);
  tampilkanError(form, error);

  const namaError = Object.keys(error);
  if (namaError.length > 0) {
    form.elements[namaError[0]].focus();      // fokus ke isian pertama yang salah
    return;
  }
  document.querySelector("#status").textContent = "Pendaftaran berhasil.";
});

// Penyimpanan: hanya tahu cara menyimpan.
function createMemoryStore() {
  const loans = [];
  return {
    countByMember: (member) => loans.filter((loan) => loan.member === member).length,
    save: (loan) => { loans.push(loan); },
  };
}

// Layanan: hanya tahu aturan.
function createLoanService(store) {
  return {
    borrow(member, book) {
      if (store.countByMember(member) >= 2) return { ok: false, error: "LIMIT_REACHED" };
      store.save({ member, book });
      return { ok: true };
    },
  };
}

// Antarmuka: menerjemahkan hasil menjadi tampilan.
const messages = { LIMIT_REACHED: "Batas dua buku sudah tercapai." };
function show(result) {
  console.log(result.ok ? "Berhasil dipinjam." : messages[result.error]);
}

const service = createLoanService(createMemoryStore());
show(service.borrow("Nina", "Laut"));
show(service.borrow("Nina", "Gunung"));
show(service.borrow("Nina", "Hutan"));

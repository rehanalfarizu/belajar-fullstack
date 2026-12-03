use akademi_stok::{ParseError, StockSummary};

fn summarize_stock(input: &str) -> Result<StockSummary, ParseError> {
    // Tentukan cara membedakan baris kosong, format salah, dan stok yang sah.
    let _ = input;
    todo!("Isi fungsi summarize_stock.");
}

fn main() {
    println!("{:?}", summarize_stock("Bumi,3\nPulang,0"));
}

#[cfg(test)]
#[path = "../tests/common/mod.rs"]
mod common;

#[cfg(test)]
#[test]
fn ringkasan_memenuhi_kontrak() {
    common::check_summary(summarize_stock);
}

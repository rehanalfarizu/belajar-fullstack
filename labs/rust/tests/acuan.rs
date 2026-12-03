mod common;

#[test]
fn ringkasan_memenuhi_kontrak() {
    common::check_summary(akademi_stok::summarize_stock);
}

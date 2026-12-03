fn available(base: i32, adjustment: i32) -> i32 {
    base + adjustment
}

fn main() {
    println!("Stok tersedia: {}", available(5, -2));
}

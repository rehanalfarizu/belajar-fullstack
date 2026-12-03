fn first_word(label: &str) -> &str {
    label.split_whitespace().next().unwrap_or("")
}

fn choose_longer<'a>(left: &'a str, right: &'a str) -> &'a str {
    if left.len() >= right.len() {
        left
    } else {
        right
    }
}

fn main() {
    let mut label = String::from("Rak utama");
    let word = first_word(&label);
    println!("Kata pertama: {word}");
    label.push_str(" lantai dua");

    let fallback = String::from("Rak");
    println!("Label lebih panjang: {}", choose_longer(&label, &fallback));
}

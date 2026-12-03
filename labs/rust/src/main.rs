use akademi_stok::summarize_stock;
use std::{env, fs, process::ExitCode};

fn main() -> ExitCode {
    let mut args = env::args_os().skip(1);
    let path = match (args.next(), args.next()) {
        (Some(path), None) => path,
        _ => {
            eprintln!("Gunakan cargo run -- JALUR_BERKAS.");
            return ExitCode::FAILURE;
        }
    };

    let input = match fs::read_to_string(path) {
        Ok(input) => input,
        Err(error) => {
            eprintln!("Berkas stok gagal dibaca: {error}");
            return ExitCode::FAILURE;
        }
    };

    match summarize_stock(&input) {
        Ok(summary) => {
            println!("Judul: {}\nEksemplar: {}", summary.titles, summary.units);
            ExitCode::SUCCESS
        }
        Err(error) => {
            eprintln!("{error}");
            ExitCode::FAILURE
        }
    }
}

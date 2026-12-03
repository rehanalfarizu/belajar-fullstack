use std::fmt;

#[derive(Debug, Default, PartialEq, Eq)]
pub struct StockSummary {
    pub titles: usize,
    pub units: u64,
}

#[derive(Debug, PartialEq, Eq)]
pub enum ParseError {
    InvalidLine(usize),
    InvalidStock(usize),
    TotalOverflow(usize),
}

impl fmt::Display for ParseError {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::InvalidLine(line) => write!(formatter, "Format baris {line} harus berupa judul,stok."),
            Self::InvalidStock(line) => write!(formatter, "Stok pada baris {line} tidak valid."),
            Self::TotalOverflow(line) => write!(formatter, "Total stok melampaui batas pada baris {line}."),
        }
    }
}

impl std::error::Error for ParseError {}

pub fn summarize_stock(input: &str) -> Result<StockSummary, ParseError> {
    let mut summary = StockSummary::default();

    for (index, line) in input.lines().enumerate() {
        if line.trim().is_empty() {
            continue;
        }
        let number = index + 1;
        let (title, stock) = line.split_once(',').ok_or(ParseError::InvalidLine(number))?;
        if title.trim().is_empty() {
            return Err(ParseError::InvalidLine(number));
        }
        let stock = stock.trim().parse::<u64>().map_err(|_| ParseError::InvalidStock(number))?;
        summary.units = summary.units.checked_add(stock).ok_or(ParseError::TotalOverflow(number))?;
        summary.titles += 1;
    }

    Ok(summary)
}

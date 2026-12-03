use akademi_stok::{ParseError, StockSummary};

pub fn check_summary(summarize: fn(&str) -> Result<StockSummary, ParseError>) {
    assert_eq!(
        summarize("Bumi, 3\n\nPulang,0\nLaut,5\r\n"),
        Ok(StockSummary { titles: 3, units: 8 }),
    );
    assert_eq!(summarize("  \n"), Ok(StockSummary { titles: 0, units: 0 }));
    assert_eq!(summarize("A,0\nB"), Err(ParseError::InvalidLine(2)));
    assert_eq!(summarize(",1"), Err(ParseError::InvalidLine(1)));
    assert_eq!(summarize("A,-1"), Err(ParseError::InvalidStock(1)));
    assert_eq!(summarize("A,1,2"), Err(ParseError::InvalidStock(1)));
    assert_eq!(
        summarize(&format!("A,{}\nB,1", u64::MAX)),
        Err(ParseError::TotalOverflow(2)),
    );
}

use std::{sync::mpsc, thread};

fn main() {
    let (sender, receiver) = mpsc::channel();
    let mut workers = Vec::new();

    for (index, part) in [vec![2_u64, 3], vec![0, 7]].into_iter().enumerate() {
        let sender = sender.clone();
        workers.push(thread::spawn(move || {
            let units = part.into_iter().sum::<u64>();
            sender.send((index + 1, units)).expect("Penerima masih aktif.");
        }));
    }
    drop(sender);

    let mut results: Vec<_> = receiver.into_iter().collect();
    for worker in workers {
        worker.join().expect("Periksa galat pada thread pekerja.");
    }
    results.sort_unstable_by_key(|(number, _)| *number);

    for (number, units) in &results {
        println!("Bagian {number}: {units}");
    }
    println!("Total: {}", results.iter().map(|(_, units)| units).sum::<u64>());
}

import { buatApp } from "./app.mjs";

const port = Number(process.env.PORT ?? 3000);
buatApp().listen(port, () => console.log(`API perpustakaan berjalan di http://localhost:${port}`));

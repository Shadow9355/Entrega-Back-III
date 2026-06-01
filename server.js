import app from './src/app.js';
import { environment } from './environment.js';

const PORT = environment.PORT;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
import { LightningElement } from 'lwc';
import procesarIdentificadores from '@salesforce/apex/readCSV_test.procesarIdentificadores';

export default class CargaCsv extends LightningElement {
    identificadores = [];
    start = 0;

    handleFileChange(event) {
        this.start = Date.now();
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            const text = reader.result;
            const rows = text.split('\n').map(r => r.trim()).filter(r => r);

            let lista = [];
            for (let i = 1; i < rows.length; i++) { // ignorar encabezado
                const cols = rows[i].split(';'); // delimitador
                if (cols.length >= 2) {
                    lista.push(cols[1]); // solo columna B (Identificador)
                }
            }
            this.identificadores = lista;
            console.log('Total identificadores:', this.identificadores.length);

            this.enviarEnBloques();
        };
        reader.readAsText(file);
    }

    async enviarEnBloques() {
        const chunkSize = 5000;
        for (let i = 0; i < this.identificadores.length; i += chunkSize) {
            const bloque = this.identificadores.slice(i, i + chunkSize);
            try {
                await procesarIdentificadores({ listaIds: bloque });
                console.log(`Bloque procesado: ${i} - ${i + bloque.length}`);
            } catch (error) {
                console.error('Error en Apex:', error);
            }
        }
        
        console.log('✅ Todos los bloques procesados');
        console.log('⏱️ Tiempo de ejecución: ', (Date.now() - this.start) / 1000, 's');
    }
}

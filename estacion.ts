import { Sujeto, Observador } from "./interfaces.ts";

export class EstacionClimatica implements Sujeto {
    // metodo para definir como privado la temperatura y los dispositivos que se van a suscribir a la estación
    private temperatura: number = 0.0;
    private dispositivos: Observador[] = [];

    public suscribir(observador: Observador): void {
        if (!this.dispositivos.includes(observador)) {
            this.dispositivos.push(observador);
        }
    }
    // Método para desuscribir un observador de la lista de dispositivos
    public desuscribir(observador: Observador): void {
        const indice = this.dispositivos.indexOf(observador);
        if (indice !== -1) {
            this.dispositivos.splice(indice, 1);
        }
    }
    // Método para notificar a todos los observadores sobre el cambio de temperatura
    public notificar(): void {
        for (const dispositivo of this.dispositivos) {
            dispositivo.actualizar(this.temperatura);
        }
    }

    // Método para cambiar la temperatura y notificar a los observadores
    public setTemperatura(nuevaTemperatura: number): void {
        console.log(`\n[Estación Central] >> La temperatura ha cambiado a ${nuevaTemperatura}°C`);
        this.temperatura = nuevaTemperatura;
        this.notificar();
    }
}
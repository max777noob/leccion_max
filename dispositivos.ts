import { Observador } from "./interfaces.ts";

export class AppMovil implements Observador {
    public actualizar(temperatura: number): void {
        console.log(` -> [App Móvil] Mostrando en interfaz móvil: ${temperatura}°C`);
    }
}

export class PanelAutopista implements Observador {
    public actualizar(temperatura: number): void {
        console.log(` -> [Panel Autopista] Alerta en carretera: Temperatura actual de ${temperatura}°C`);
    }
}
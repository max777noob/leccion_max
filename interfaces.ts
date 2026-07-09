export interface Observador {
    actualizar(temperatura: number): void;
}

export interface Sujeto {
    suscribir(observador: Observador): void;
    desuscribir(observador: Observador): void;
    notificar(): void;
}
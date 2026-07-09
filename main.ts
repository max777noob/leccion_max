import { EstacionClimatica } from "./estacion.ts"; 
import { AppMovil, PanelAutopista } from "./dispositivos.ts"; 

//Instanciar el emisor central (Sujeto)
const estacion = new EstacionClimatica();

//Instanciar los dispositivos receptores (Observadores)
const appCliente = new AppMovil();
const panelCarretera = new PanelAutopista();
const appmovil2 = new AppMovil();
//Vincular los dispositivos a la estación
estacion.suscribir(appCliente);
estacion.suscribir(panelCarretera);
estacion.suscribir(appmovil2);

//Simulación: Cambiar la temperatura dos veces e imprimir de forma automática
estacion.setTemperatura(24.5);
estacion.setTemperatura(28.0);
import { Transporte } from "./Transporte";
import { Usuario } from "./Usuario";

export class RegistroTransporte{
    idRegistroTransporte: number = 0;
    Usuario:Usuario = new Usuario();
    Transporte:Transporte = new Transporte();
    distanciaKm:number = 0;
    co2Emision:number = 0;
    fecha:Date = new Date;
}
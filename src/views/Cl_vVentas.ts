import Cl_mVendedores from "../models/Cl_mVendedores";
import Cl_mVentas from "../models/Cl_mVentas";

export default class Cl_vVentas{
    lblmenos100: HTMLLabelElement;
    lblmas100: HTMLLabelElement;
    lbltotVentas: HTMLLabelElement;
    btProcesarVendedor: HTMLButtonElement;
    lblPorcentajeVentaMenores: HTMLLabelElement;

    constructor(){
        this.lblmenos100 = document.getElementById(
            "body_lblmenos100",
        ) as HTMLLabelElement;
        this.lblmas100 = document.getElementById(
            "body_lblmas100",
        ) as HTMLLabelElement;
        this.lbltotVentas = document.getElementById(
            "body_lbltotVentas",
        ) as HTMLLabelElement;
        this.btProcesarVendedor = document.getElementById(
            "body_btProcesarVendedor",
        ) as HTMLButtonElement;
        this.lblPorcentajeVentaMenores = document.getElementById(
           "body_lblPorcentajeVentaMenores" 
        ) as HTMLLabelElement;
    }

    reportar({ventas}: {ventas: Cl_mVentas}):void {
        this.lblmenos100!.innerHTML = `${ventas.menos100}`;
        this.lblmas100!.innerHTML = `${ventas.mas100}`;
        this.lbltotVentas!.innerHTML = `${ventas.totVentas}`;
        this.lblPorcentajeVentaMenores!.innerHTML =  `${ventas.PorcentajeVentaMenores}`;
    }
}
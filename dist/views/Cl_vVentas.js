export default class Cl_vVentas {
    lblmenos100;
    lblmas100;
    lbltotVentas;
    btProcesarVendedor;
    lblPorcentajeVentaMenores;
    constructor() {
        this.lblmenos100 = document.getElementById("body_lblmenos100");
        this.lblmas100 = document.getElementById("body_lblmas100");
        this.lbltotVentas = document.getElementById("body_lbltotVentas");
        this.btProcesarVendedor = document.getElementById("body_btProcesarVendedor");
        this.lblPorcentajeVentaMenores = document.getElementById("body_lblPorcentajeVentaMenores");
    }
    reportar({ ventas }) {
        this.lblmenos100.innerHTML = `${ventas.menos100}`;
        this.lblmas100.innerHTML = `${ventas.mas100}`;
        this.lbltotVentas.innerHTML = `${ventas.totVentas}`;
        this.lblPorcentajeVentaMenores.innerHTML = `${ventas.PorcentajeVentaMenores}`;
    }
}
//# sourceMappingURL=Cl_vVentas.js.map
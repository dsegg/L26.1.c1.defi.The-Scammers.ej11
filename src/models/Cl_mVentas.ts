import Cl_mVendedores from "./Cl_mVendedores.js";

export default class Cl_mVentas{
    private _men100: number = 0;
    private _may100: number = 0;
    private _cntventas: number = 0;
    private _acmVentas: number= 0;
    

    procesarVendendor(vendedores: Cl_mVendedores):void {
        if(vendedores.montVentas <= 100)
            this._men100++;
        
        if(vendedores.montVentas > 100)
            this._may100++;

        this._acmVentas += vendedores.montVentas;

        this._cntventas++;

    }
    get  menos100():number {
        return this._men100;
    }
    get mas100(): number {
        return this._may100;
    }
    get totVentas(): number {
        return this._acmVentas;
    }
    get PorcentajeVentaMenores(): number{
        return (this._men100*100)/this._cntventas
    }
}
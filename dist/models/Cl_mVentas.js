export default class Cl_mVentas {
    _men100 = 0;
    _may100 = 0;
    _cntventas = 0;
    _acmVentas = 0;
    procesarVendendor(vendedores) {
        if (vendedores.montVentas <= 100)
            this._men100++;
        if (vendedores.montVentas > 100)
            this._may100++;
        this._acmVentas += vendedores.montVentas;
        this._cntventas++;
    }
    get menos100() {
        return this._men100;
    }
    get mas100() {
        return this._may100;
    }
    get totVentas() {
        return this._acmVentas;
    }
    get PorcentajeVentaMenores() {
        return (this._men100 * 100) / this._cntventas;
    }
}
//# sourceMappingURL=Cl_mVentas.js.map
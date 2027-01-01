declare function coinSelect<I extends coinSelect.UTXO, T extends coinSelect.Target>(
    utxos: I[],
    outputs: T[],
    feeRate: number
): coinSelect.SelectedUTXO<I, T>;

declare namespace coinSelect {
    interface UTXO {
        value: number;
        script?: Uint8Array;
        txid?: string | Uint8Array;
        txId?: string | Uint8Array;
        vout?: number;
        nonWitnessUtxo?: Uint8Array;
        witnessUtxo?: {
            script: Uint8Array;
            value: number;
        };
    }

    interface Target {
        value: number;
        address?: string;
        script?: Uint8Array;
    }

    // Selected inputs and targets retain their metadata. Change has only a value.
    interface SelectedUTXO<I extends UTXO = UTXO, T extends Target = Target> {
        inputs?: I[];
        outputs?: ((T & Target) | { value: number; address?: undefined; script?: undefined })[];
        fee: number;
    }
}

export = coinSelect;

declare function coinSelect(params: coinSelect.ICoinSelectParams): coinSelect.ICoinSelectResult;

declare namespace coinSelect {
    type IPaymentType = 'p2pkh' | 'p2sh' | 'p2tr' | 'p2wpkh' | 'p2wsh';
    interface IUtxo {
        vout: number;
        txid: string;
        amount: string;
        coinbase: boolean;
        own: boolean;
        confirmations: number;
        required?: boolean;
    }

    interface IOutputPayment {
        type: 'payment';
        address: string;
        amount: string;
    }

    interface IOutputSendMax {
        type: 'send-max'; // only one in TX request
        address: string;
        amount?: typeof undefined;
    }

    interface IOutputOpreturn {
        type: 'opreturn';
        dataHex: string;
        amount?: typeof undefined;
        address?: typeof undefined;
    }
    interface IOutputChange {
        type: 'change';
        amount: string;
    }

    type IFinalOutput =
        | IOutputPayment
        | IOutputSendMax
        | IOutputOpreturn;

    interface IChangeAddress {
        address: string;
        path: string;
    }

    interface ICoinSelectParams {
        utxos: IUtxo[];
        outputs: IFinalOutput[];
        feeRate: string | number;
        changeAddress: IChangeAddress;
        network: any;
        txType: IPaymentType
        baseFee?: number;
        dustThreshold?: number;
        sortingStrategy?: 'bip69' | 'none' | 'random';
    }

    interface ICoinSelectResult {
        type: 'final';
        max?: string;
        totalSpent: string;
        fee: string;
        feePerByte: string;
        bytes: number;
        inputs: IUtxo[];
        outputs: (IFinalOutput | IOutputChange)[];
        outputsPermutation: number[];
    }
}

export = coinSelect;

import coinSelect = require('..')
import witness = require('../witness')
import type { IFinalOutput } from '../witness'

const inputs = [{ txId: 'example', vout: 0, value: 10000 }]
const targets = [{ address: 'example', value: 5000 }]
const result = coinSelect(inputs, targets, 1)
const id: string | undefined = result.inputs?.[0].txId
const address: string | undefined = result.outputs?.[0].address
// @ts-expect-error a change output has no address
const requiredAddress: string = result.outputs![0].address
// @ts-expect-error fee rates must be numeric
coinSelect(inputs, targets, '1')

const scripted = coinSelect(inputs, [{ script: new Uint8Array(1), value: 0 }], 1)
const script: Uint8Array | undefined = scripted.outputs?.[0].script
const changeAddress: string | undefined = scripted.outputs?.[0].address

declare const params: witness.ICoinSelectParams
const outputs: IFinalOutput[] = [
  { type: 'payment', address: 'example', amount: '1000' },
  { type: 'send-max', address: 'example' },
  { type: 'opreturn', dataHex: '00' }
]
const fee: string = witness({ ...params, outputs }).fee
// @ts-expect-error a payment requires an amount
const invalid: IFinalOutput = { type: 'payment', address: 'example' }

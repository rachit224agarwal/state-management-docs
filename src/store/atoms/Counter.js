import { atom, selector } from 'recoil'

export const counterAtom = atom({
    key : "counter",
    default : 0
})

export const isEven = selector({
    key : "isEven",
    get : function({ get }){
        const counter = get(counterAtom);
        const checkEven = (counter % 2 == 0);
        return checkEven;
    }
})
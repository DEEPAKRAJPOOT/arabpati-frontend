import { bchIcon, btcIcon, dogeIcon, ethIcon, ltcIcon, solIcon, trxIcon, usdtIcon, xlmIcon, xrpIcon } from '@/assets/png';
import { coins, usd } from '@/assets/svg';

export const options = [
    {
        label: 'Buy',
        value: 'buy'
    },
    {
        label: 'Redeem',
        value: 'redeem'
    }, {
        label: 'Rain',
        value: 'rains'
    }, {
        label: 'Tips',
        value: 'tips'
    },
];

export const BuyList = [
    {
        id: 1,
        amount: 10,
        coins: 100000
    },
    {
        id: 2,
        amount: 20,
        coins: 200000
    },
    {
        id: 3,
        amount: 30,
        coins: 300000
    },
    {
        id: 4,
        amount: 40,
        coins: 400000
    },
    {
        id: 5,
        amount: 50,
        coins: 500000
    },

];

export const REEDEM_DROPDOWN_LIST = [
    {
        id: 1,
        icon: btcIcon,
        name: 'btc',
    },
    {
        id: 2,
        icon: ethIcon,
        name: 'eth',
    },
    {
        id: 3,
        icon: dogeIcon,
        name: 'doge',
    },
    {
        id: 4,
        icon: ltcIcon,
        name: 'ltc',
    },
    {
        id: 5,
        icon: bchIcon,
        name: 'bch',
    },
    {
        id: 6,
        icon: usdtIcon,
        name: 'usdt',
    },
    {
        id: 7,
        icon: trxIcon,
        name: 'trx',
    },
    {
        id: 8,
        icon: xrpIcon,
        name: 'xrp',
    },
    {
        id: 9,
        icon: xlmIcon,
        name: 'xlm',
    },
    {
        id: 10,
        icon: solIcon,
        name: 'sol',
    },
];

export const RainCurrencyList = [
    {
        id: 1,
        icon: coins,
        name: 'GC',
        placeholder: '50000',
        range: '50000GC - 5000000GC'
    },
    {
        id: 2,
        icon: usd,
        name: 'SC',
        placeholder: '1',
        range: '0.1SC - 100SC'
    },
];

export const Msg=[
    {
        id:1 ,
        msg:'Good luck everyone!'
    },
    {
        id:2 ,
        msg:'This site is amazing'
    },
    {
        id:3 ,
        msg:'Love you so much'
    },
    {
        id:4 ,
        msg:'What a day of luck'
    },
    {
        id:5 ,
        msg:'Winner winner bird dinner'
    },
];

export const TipCurrencyList = [
    {
        id: 1,
        icon: coins,
        name: 'GC',
    },
    {
        id: 2,
        icon: usd,
        name: 'SC',
    },
];
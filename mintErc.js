import { configDotenv } from "dotenv";
import fs from 'fs';
import {
    Account,
    RpcProvider,
    TransactionType,
    json,
    CallData,
    byteArray,
    CairoOption,
    cairo,
    Contract,
    CairoOptionVariant,
} from "starknet";


configDotenv();


const erc20Class = "0x076791ef97c042f81fbf352ad95f39a22554ee8d7927b2ce3c681f3418b5206a";
const private_key = process.env.PVT_KEY;
const addr = process.env.ADDR;

const rpc = process.env.RPC;

const provider = new RpcProvider({ nodeUrl: rpc });



const ercAbi = fs.readFileSync('./Erc20OPZAbi.json', 'utf-8');

const compiledErc = json.parse(ercAbi);



const account = new Account(provider, addr, private_key);




async function main() {

    const premint = BigInt(10);
    const decimal = BigInt(8);
    const recipient = addr;

    const initialTk = cairo.uint256(premint * 10n ** 18n);

    const constractConstrutor = CallData.compile({
        name: 'Gaus',
        symbol: 'GS',
        decimals: decimal,
        inital_supply: initialTk,
        recipient: recipient, //user starknet
        permitted_minter: addr, // our address
        provisional_governance_admin: addr,
        upgrade_delay: 100000000n
    })

    const deploy = await account.deployContract({
        classHash: erc20Class,
        constructorCalldata: constractConstrutor,
    })
    console.log("contract deployed to", deploy.transaction_hash);
    await provider.waitForTransaction(deploy.transaction_hash);



}
main();
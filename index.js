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
    Contract,
    CairoOptionVariant,
} from "starknet";


configDotenv();

const private_key = process.env.PVT_KEY;
const addr = process.env.ADDR;

const rpc = process.env.RPC;

const provider = new RpcProvider({ nodeUrl: rpc });

const orderAddr = "0x04d14c9ebb8aec5dbd4a2b98da75ff831885f15e65adb0b989fdaaeea79ac81e";
const strk = "0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d";


const abiString = fs.readFileSync('./myAbi.json', 'utf8');
const Compiledabi = json.parse(abiString);

const orderContract = new Contract(Compiledabi, orderAddr, provider);


const ercAbi = fs.readFileSync('./Erc20Abi.json', 'utf-8');
const compiledErc = json.parse(ercAbi);

const strkContract = new Contract(compiledErc, strk, provider);


const account = new Account(provider, addr, private_key);
orderContract.connect(account);
strkContract.connect(account);

async function main() {

    const approveCall = await strkContract.populate('approve', [addrContract, "10000"]);
    const response = await strkContract.approve(approveCall.calldata);
    await provider.waitForTransaction(response.transaction_hash);

    const etchData = {
        name: "MyToken",
        symbol: "MTK",
        premine: new CairoOption(CairoOptionVariant.None),
        amount: 1000n,
        cap: 1000000n
    };

    const requestCall = await orderContract.populate("request_order", [etchData]);
    const requestResponse = await orderContract.request_order(requestCall.calldata);
    console.log("hash is", requestResponse.transaction_hash);
    await provider.waitForTransaction(requestResponse.transaction_hash);


    const data = await orderContract.query_order(0);
    console.log(data);
}

async function getAbi() {
    const compressedContract = await provider.getClassAt("0x07fee22e9965a3bbed173ec1cdf138356a030ab40ba64b1af1d990509bbad8d9");
    fs.writeFileSync('./Erc20OPZAbi.json', json.stringify(compressedContract.abi, undefined, 2));
}
getAbi();
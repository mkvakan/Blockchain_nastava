import { BrowserProvider, Contract, JsonRpcProvider } from "ethers";
import podaci from "./ugovori/LabCoin.json";

const CITANJE_RPC = "/sepolia-rpc";

let provider;

export function ocekivaniChainId() {
  return podaci.chainId;
}

export function blokObjave() {
  return podaci.blokObjave;
}

export function dohvatiProvider() {
  if (!window.ethereum) return null;
  if (!provider) provider = new BrowserProvider(window.ethereum);
  return provider;
}

export function zaboraviProvider() {
  provider = undefined;
}

export function ugovorZaCitanje() {
  const trenutni = dohvatiProvider();
  if (!trenutni) return null;
  return new Contract(podaci.adresa, podaci.abi, trenutni);
}

export async function tokenZaPisanje() {
  const trenutni = dohvatiProvider();
  if (!trenutni) return null;
  const signer = await trenutni.getSigner();
  return new Contract(podaci.adresa, podaci.abi, signer);
}

export async function procitajDodjele() {
  const citanje = new JsonRpcProvider(`${window.location.origin}${CITANJE_RPC}`, 11155111, {
    staticNetwork: true,
  });
  const ugovor = new Contract(podaci.adresa, podaci.abi, citanje);
  return ugovor.queryFilter(ugovor.filters.Transfer(), podaci.blokObjave, "latest");
}

import { BrowserProvider, Contract } from "ethers";
import podaci from "./ugovori/LabCoin.json";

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

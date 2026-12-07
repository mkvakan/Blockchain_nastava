import { network } from "hardhat";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Tri vrijednosti iz README-a. Skripta ne objavljuje ugovor.
const NAZIV_UGOVORA = "LabCoin";
const ADRESA = "0x707877FbE5642D8552B0259bcfDDEF8bd2A11E04";
const HASH_OBJAVE = "0x9630d4611192b707542e591eecf9c406e77db1dc1766a6f8cccb789f3310169a";

const { ethers, networkName } = await network.connect();
const chainId = Number((await ethers.provider.getNetwork()).chainId);

let adresa;
try {
  adresa = ethers.getAddress(ADRESA.toLowerCase());
} catch {
  console.error(`Adresa ${ADRESA} nije ispravna.`);
  process.exit(1);
}

const kod = await ethers.provider.getCode(adresa);
if (kod === "0x" || kod === "0x0") {
  console.error(
    `Na mrezi ${networkName} (chainId ${chainId}) nema ugovora na adresi ${adresa}.`,
  );
  process.exit(1);
}

const potvrda = await ethers.provider.getTransactionReceipt(HASH_OBJAVE);
if (potvrda === null) {
  console.error(
    `Na mrezi ${networkName} (chainId ${chainId}) nema transakcije objave ${HASH_OBJAVE}.`,
  );
  process.exit(1);
}

if (!potvrda.contractAddress || potvrda.contractAddress.toLowerCase() !== adresa.toLowerCase()) {
  console.error(
    `Adresa iz potvrde objave (${potvrda.contractAddress}) nije upisana adresa ${adresa}.`,
  );
  process.exit(1);
}

const putanjaArtefakta = resolve(
  "artifacts",
  "contracts",
  `${NAZIV_UGOVORA}.sol`,
  `${NAZIV_UGOVORA}.json`,
);
const { abi } = JSON.parse(readFileSync(putanjaArtefakta, "utf8"));
const blokObjave = Number(potvrda.blockNumber);
const odredisna = resolve("frontend", "src", "ugovori", `${NAZIV_UGOVORA}.json`);

mkdirSync(dirname(odredisna), { recursive: true });
writeFileSync(
  odredisna,
  `${JSON.stringify({ adresa, chainId, blokObjave, abi }, null, 2)}\n`,
);

console.log(`chainId ${chainId}`);
console.log(`blokObjave ${blokObjave}`);
console.log(`Zapisano: ${odredisna}`);

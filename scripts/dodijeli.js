import { network } from "hardhat";

// Adresa iz uspjesne objave na Sepoliji. Adresu clana upisi prije pokretanja.
const ADRESA_TOKENA = "0x707877fbe5642d8552b0259bcfddef8bd2a11e04";
const ADRESA_CLANA = "0xdcF5076728a1d8515C0b27A87FEba088D346f61C";

const { ethers } = await network.connect();

if (!ethers.isAddress(ADRESA_CLANA)) {
  throw new Error("Upisi ADRESA_CLANA u scripts/dodijeli.js");
}

const token = await ethers.getContractAt("LabCoin", ADRESA_TOKENA);
const JEDINICA = 10n ** 6n;

async function cijeliSaldo() {
  return (await token.balanceOf(ADRESA_CLANA)) / JEDINICA;
}

let saldo = await cijeliSaldo();
if (saldo < 10n) {
  const tx = await token.izdajLabCoin(ADRESA_CLANA, 10, { gasLimit: 400_000n });
  console.log("Transakcija dodjele:", tx.hash);
  await tx.wait();
  for (let i = 0; i < 5 && saldo < 10n; i++) {
    saldo = await cijeliSaldo();
  }
}

console.log("Saldo clana:", saldo.toString());

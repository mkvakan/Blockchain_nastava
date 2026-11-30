import { network } from "hardhat";

const { ethers, networkName } = await network.connect();
const [vlasnik] = await ethers.getSigners();

console.log("Mreza:", networkName, "| racun:", vlasnik.address);
console.log(
  "Saldo:",
  ethers.formatEther(await ethers.provider.getBalance(vlasnik.address)),
  "ETH",
);

const token = await ethers.deployContract("LabCoin");
console.log("Transakcija objave:", token.deploymentTransaction().hash);
await token.waitForDeployment();

const adresa = await token.getAddress();
console.log("Token objavljen na adresi:", adresa);

const tx = await token.postaviAdministratora(vlasnik.address, true, {
  gasLimit: 300_000n,
});
await tx.wait();
console.log("Postavljen administrator, transakcija:", tx.hash);

if (networkName === "sepolia") {
  console.log("Etherscan:", `https://sepolia.etherscan.io/address/${adresa}`);
}

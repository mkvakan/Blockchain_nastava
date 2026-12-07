import { defineStore } from "pinia";
import { computed, ref } from "vue";
import {
  dohvatiProvider,
  ocekivaniChainId,
  procitajDodjele,
  ugovorZaCitanje,
  zaboraviProvider,
} from "../blockchain";

export const useNovcanikStore = defineStore("novcanik", () => {
  const adresa = ref("");
  const chainId = ref(null);
  const saldo = ref(null);
  const jeAdmin = ref(false);
  const greska = ref("");
  const povijest = ref([]);
  const ocekivani = ocekivaniChainId();
  let slusa = false;

  const kratkaAdresa = computed(() => {
    if (!adresa.value) return "";
    return `${adresa.value.slice(0, 6)}…${adresa.value.slice(-4)}`;
  });

  const mrezaIspravna = computed(() => chainId.value === ocekivani);

  const saldoTekst = computed(() => (saldo.value === null ? "" : saldo.value.toString()));

  const uloga = computed(() => (jeAdmin.value ? "administrator" : "nije administrator"));

  function ocistiPodatke() {
    saldo.value = null;
    jeAdmin.value = false;
    povijest.value = [];
  }

  async function osvjezi() {
    greska.value = "";
    if (!window.ethereum) {
      greska.value = "MetaMask nije instaliran.";
      chainId.value = null;
      ocistiPodatke();
      return;
    }

    const provider = dohvatiProvider();
    if (!provider) {
      greska.value = "MetaMask nije instaliran.";
      return;
    }

    try {
      const mreza = await provider.getNetwork();
      chainId.value = Number(mreza.chainId);
      if (chainId.value !== ocekivani) {
        ocistiPodatke();
        greska.value = `Pogrešna mreža. Očekuje se chainId ${ocekivani}.`;
        return;
      }

      const racuni = await window.ethereum.request({ method: "eth_accounts" });
      adresa.value = racuni?.[0] ?? "";
      if (!adresa.value) {
        ocistiPodatke();
        return;
      }

      const ugovor = ugovorZaCitanje();
      saldo.value = await ugovor.balanceOf(adresa.value);
      jeAdmin.value = await ugovor.jeAdministrator(adresa.value);
      try {
        const dogadjaji = await procitajDodjele();
        povijest.value = dogadjaji
          .map((dogadjaj) => ({
            kljuc: `${dogadjaj.transactionHash}-${dogadjaj.index}`,
            clan: dogadjaj.args.to,
            iznos: dogadjaj.args.value.toString(),
            razlog: "",
            blok: dogadjaj.blockNumber,
            hash: dogadjaj.transactionHash,
          }))
          .sort((a, b) => b.blok - a.blok || b.kljuc.localeCompare(a.kljuc));
      } catch (err) {
        povijest.value = [];
        const detalj = String(err?.error?.message || err?.shortMessage || err?.message || "").slice(0, 140);
        greska.value = detalj
          ? `Povijest dodjela nije pročitana. ${detalj}`
          : "Povijest dodjela nije pročitana.";
      }
    } catch {
      ocistiPodatke();
      greska.value = "Čitanje s lanca nije uspjelo.";
    }
  }

  async function spoji() {
    greska.value = "";
    if (!window.ethereum) {
      greska.value = "MetaMask nije instaliran.";
      return;
    }
    slusaj();
    try {
      await window.ethereum.request({
        method: "wallet_requestPermissions",
        params: [{ eth_accounts: {} }],
      });
      const racuni = await window.ethereum.request({ method: "eth_requestAccounts" });
      adresa.value = racuni?.[0] ?? "";
      await osvjezi();
    } catch (err) {
      if (err?.code === 4001) greska.value = "Odbio si zahtjev u MetaMasku.";
      else greska.value = "Spajanje novčanika nije uspjelo.";
    }
  }

  async function odjavi() {
    if (!window.ethereum) {
      adresa.value = "";
      chainId.value = null;
      ocistiPodatke();
      return true;
    }
    try {
      await window.ethereum.request({
        method: "wallet_revokePermissions",
        params: [{ eth_accounts: {} }],
      });
    } catch (err) {
      if (err?.code === 4001) {
        greska.value = "Odjava je odbijena u MetaMasku.";
        return false;
      }
      greska.value = "MetaMask nije pustio odjavu. U novčaniku odspoji ovu stranicu, pa se spoji opet.";
      return false;
    }
    adresa.value = "";
    chainId.value = null;
    ocistiPodatke();
    greska.value = "";
    zaboraviProvider();
    return true;
  }

  function slusaj() {
    if (!window.ethereum || slusa) return;
    slusa = true;
    window.ethereum.on("accountsChanged", (racuni) => {
      adresa.value = racuni?.[0] ?? "";
      osvjezi();
    });
    window.ethereum.on("chainChanged", () => {
      zaboraviProvider();
      osvjezi();
    });
  }

  async function pripremi() {
    slusaj();
    if (!window.ethereum) {
      greska.value = "MetaMask nije instaliran.";
      return;
    }
    const racuni = await window.ethereum.request({ method: "eth_accounts" });
    adresa.value = racuni?.[0] ?? "";
    if (adresa.value) await osvjezi();
  }

  return {
    adresa,
    chainId,
    saldo,
    jeAdmin,
    greska,
    povijest,
    ocekivaniChainId: ocekivani,
    kratkaAdresa,
    mrezaIspravna,
    saldoTekst,
    uloga,
    spoji,
    odjavi,
    osvjezi,
    pripremi,
  };
});

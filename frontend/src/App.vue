<script setup>
import { onMounted, ref } from 'vue'
import { useNovcanikStore } from './stores/novcanik'
import { useUiStore } from './stores/ui'
import { useWalletStore } from './stores/wallet'
import HomeView from './views/HomeView.vue'
import AboutView from './views/AboutView.vue'

const ui = useUiStore()
const wallet = useWalletStore()
const novcanik = useNovcanikStore()
const primatelj = ref('')
const iznos = ref('')
const razlog = ref('')
const slanjeUTijeku = () => novcanik.status === 'potpis' || novcanik.status === 'cekanje'

function posalji() {
  novcanik.dodijeli(primatelj.value, iznos.value, razlog.value)
}

onMounted(() => {
  wallet.listen()
  wallet.refresh()
  novcanik.pripremi()
})

async function odjavi() {
  const gotovo = await novcanik.odjavi()
  if (gotovo) wallet.disconnect()
}
</script>

<template>
  <div class="app">
    <header class="header">
      <button class="brand" type="button" @click="ui.show('home')">ChainLab</button>
      <nav class="nav">
        <button
          type="button"
          :class="{ active: ui.page === 'home' }"
          @click="ui.show('home')"
        >
          Početna
        </button>
        <button
          type="button"
          :class="{ active: ui.page === 'about' }"
          @click="ui.show('about')"
        >
          O nama
        </button>
      </nav>
      <div class="wallet">
        <div class="wallet-actions">
          <button v-if="!novcanik.adresa" class="connect" type="button" @click="novcanik.spoji">
            Spoji MetaMask
          </button>
          <template v-else>
            <span class="connect">{{ novcanik.kratkaAdresa }}</span>
            <button class="disconnect" type="button" @click="odjavi">Odjavi</button>
          </template>
        </div>
        <p v-if="novcanik.greska" class="wallet-note" role="status">{{ novcanik.greska }}</p>
      </div>
    </header>
    <main>
      <section class="panel token">
        <h2>LabCoin</h2>
        <p v-if="!novcanik.adresa">Spoji MetaMask da sučelje vidi adresu. Privatni ključ ostaje u novčaniku.</p>
        <template v-else-if="novcanik.mrezaIspravna">
          <p class="account">{{ novcanik.adresa }}</p>
          <p class="balance">Saldo: {{ novcanik.saldoTekst }}</p>
          <p>Uloga: {{ novcanik.uloga }}</p>
          <form v-if="novcanik.jeAdmin" class="send-box" @submit.prevent="posalji">
            <label>
              Adresa primatelja
              <input
                v-model="primatelj"
                name="primatelj"
                autocomplete="off"
                spellcheck="false"
                placeholder="0x..."
                :disabled="slanjeUTijeku()"
              />
            </label>
            <label>
              Iznos (cijeli LBC)
              <input
                v-model="iznos"
                name="iznos"
                inputmode="numeric"
                placeholder="10"
                :disabled="slanjeUTijeku()"
              />
            </label>
            <label>
              Razlog
              <input
                v-model="razlog"
                name="razlog"
                autocomplete="off"
                placeholder="Radionica"
                :disabled="slanjeUTijeku()"
              />
            </label>
            <p class="form-note">Razlog ostaje ovdje. Ugovor prima samo adresu i iznos.</p>
            <button class="send" type="submit" :disabled="slanjeUTijeku()">Dodijeli</button>
            <p
              v-if="novcanik.poruka"
              class="form-note"
              :class="{ warn: novcanik.status === 'greska' }"
              role="status"
            >
              {{ novcanik.poruka }}
              <a
                v-if="novcanik.hash"
                :href="`https://sepolia.etherscan.io/tx/${novcanik.hash}`"
                target="_blank"
                rel="noopener noreferrer"
              >{{ novcanik.hash }}</a>
            </p>
          </form>
        </template>

        <h2>Povijest dodjela</h2>
        <p v-if="novcanik.mrezaIspravna && !novcanik.greska && novcanik.saldo !== null && novcanik.povijest.length === 0">
          Nema dodjela od bloka objave.
        </p>
        <table v-if="novcanik.povijest.length" class="history">
          <thead>
            <tr>
              <th>Član</th>
              <th>Iznos</th>
              <th>Razlog</th>
              <th>Blok</th>
              <th>Transakcija</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="red in novcanik.povijest" :key="red.kljuc">
              <td class="account">{{ red.clan }}</td>
              <td>{{ red.iznos }}</td>
              <td>{{ red.razlog || "—" }}</td>
              <td>{{ red.blok }}</td>
              <td>
                <a
                  :href="`https://sepolia.etherscan.io/tx/${red.hash}`"
                  target="_blank"
                  rel="noopener noreferrer"
                >{{ red.hash.slice(0, 10) }}…</a>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <HomeView v-if="ui.page === 'home'" />
      <AboutView v-else />
    </main>
  </div>
</template>

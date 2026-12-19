<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title> Pawdoption App </q-toolbar-title>

        <div>Quasar v{{ $q.version }}</div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Essential Links </q-item-label>

        <EssentialLink
          v-for="link in linksList"
          :key="link.label"
          v-bind="link"
        />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import EssentialLink from '@/components/EssentialLink.vue'

const linksList = [
  {
    label: 'Naslovnica',
    caption: 'Početna stranica',
    icon: 'home',
    link: '#/'
  },
  {
    label: 'Login',
    caption: 'Login korisnika',
    icon: 'school',
    link: '#/login'
  },
  {
    label: 'Registracija',
    caption: 'Registracija novog korisnika',
    icon: 'code',
    link: '#/registracija'
  },
  {
    label: 'Profil',
    caption: 'Prikaz profila korisnika',
    icon: 'chat',
    link: '#/profil'
  },
  {
    label: 'O nama',
    caption: 'Informacije o aplikaciji',
    icon: 'record_voice_over',
    link: '#/o-nama'
  },
  {
    label: 'Popis životinja',
    caption: 'Pregled životinja za udomljavanje',
    icon: 'public',
    link: '#/popis-zivotinja'
  },
  {
    label: 'Detalji životinje',
    caption: 'Detaljan profil životinje',
    icon: 'favorite',
    link: '#/zivotinja/:id'
  },
  {
   label: 'Zahtjev za udomljavanje',
    caption: 'Ovdje možete poslati zahtjev za udomljavanje odabrane životinje',
    icon: 'favorite',
    link: '#/zahtjev-za-udomljavanje' 
  },
   {
    label: 'Kontakt',
    caption: 'Kotaktirajte nas',
    icon: 'rss_feed',
    link: '#/kontakt'
  },
  {
    label: 'Lokacija',
    caption: 'Lokacija dostupnih azila',
    icon: 'favorite',
    link: '#/lokacija'
  }
]

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

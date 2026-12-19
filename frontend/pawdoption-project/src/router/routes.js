const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/IndexPage.vue') },
      { path: 'second', component: () => import('@/pages/SecondPage.vue') },
      { path: 'login', component: () => import('@/pages/LoginPage.vue') },
      { path: 'registracija', component: () => import('@/pages/RegistracijaPage.vue') },
      { path: 'profil', component: () => import('@/pages/ProfilPage.vue') },
      { path: 'o-nama', component: () => import('@/pages/ONamaPage.vue') },
      { path: 'popis-zivotinja', component: () => import('@/pages/PopisZivotinjaPage.vue') },
      { path: 'zivotinja/:id', component: () => import('@/pages/DetaljiZivotinjePage.vue') },
      { path: 'zahtjev-za-udomljavanje', component: () => import('@/pages/ZahtjevZaUdomljavanjePage.vue') },
      { path: 'kontakt', component: () => import('@/pages/KontaktPage.vue') },
      { path: 'lokacija', component: () => import('@/pages/LokacijaPage.vue') },
      
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes

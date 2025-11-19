import { Routes } from '@angular/router';
import { Login } from './pages/auth/login/login';
import { Registro } from './pages/auth/registro/registro';
import { Landing } from './pages/landing/landing';

import { Usuariolistar } from './components/usuario/usuariolistar/usuariolistar';
import { UsuarioCrear } from './components/usuario/usuariocrear/usuariocrear';

import { Home } from './pages/home/home';
import { HomeDashboard } from './components/dashboard/home-dashboard';

import { Transportelistar } from './components/transporte/transportelistar/transportelistar';
import { Transporteinsertar } from './components/transporte/transporteinsertar/transporteinsertar';

import { Retolistar } from './components/reto/retolistar/retolistar';
import { Retocrear } from './components/reto/retocrear/retocrear';
import { ParticipacionRetoListar } from './components/participacionreto/participacionretolistar/participacionretolistar';
import { ParticipacionRetoCrear } from './components/participacionreto/participacionretocrear/participacionretocrear';
import { EventoListar } from './components/evento/eventolistar/eventolistar';
import { EventoCrear } from './components/evento/eventocrear/eventocrear';
import { RegistroEventoListar } from './components/registroevento/registroeventolistar/registroeventolistar';
import { RegistroEventoCrear } from './components/registroevento/registroeventocrear/registroeventocrear';

export const routes: Routes = [
    { path: '', component: Landing },
    { path: 'login', component: Login },
    { path: 'registro', component: Registro },

    // HOME + SUBMENÚS (retos, etc)
    { path: 'home', component: Home,
        children: [
            { path: '',component:HomeDashboard },

            // RUTAS QUE USAS EN EL MENÚ
            { path: 'retos/listar', component: Retolistar },
            { path: 'retos/crear', component: Retocrear },
            { path: 'retos/editar/:id', component: Retocrear },
            
            { path: 'participacionretos/listar', component: ParticipacionRetoListar },
            { path: 'participacionretos/crear', component: ParticipacionRetoCrear },
            { path: 'participacionretos/editar/:id', component: ParticipacionRetoCrear },

            { path: 'eventos/listar', component: EventoListar},
            { path: 'eventos/crear', component: EventoCrear},
            { path: 'eventos/editar/:id', component: EventoCrear},

            { path: 'registroeventos/listar', component: RegistroEventoListar},
            { path: 'registroeventos/crear', component: RegistroEventoCrear},
            { path: 'registroeventos/editar/:id', component: RegistroEventoCrear},

            //OPCIONAL: si quieres que Home cargue algo por defecto
            { path: '', redirectTo: 'retos/listar', pathMatch: 'full' }
        ]
    },

    // --- USUARIOS ---
    { path: 'usuarios/listar', component: Usuariolistar },
    { path: 'usuarios/crear', component: UsuarioCrear },

    // --- TRANSPORTE --- (COINCIDE CON LO QUE TÚ PONES EN EL MENÚ)
    { path: 'transporte/listar', component: Transportelistar },
    { path: 'transporte/registrar', component: Transporteinsertar },
    { path: 'transporte/actualizar/:id', component: Transporteinsertar },
];
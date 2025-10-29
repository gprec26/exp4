import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Dest } from './dest/dest';
import { Book } from './book/book';
export const routes: Routes = [
    {path: '', component:Home},
    {path: 'dest', component: Dest},
    {path: 'book', component: Book},
];
